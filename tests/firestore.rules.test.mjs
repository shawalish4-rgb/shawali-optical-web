import fs from "node:fs";
import { before, after, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails
} from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, query, where } from "firebase/firestore";

const projectId = "shawali-optical-rules-test";
let env;

before(async () => {
  env = await initializeTestEnvironment({
    projectId,
    firestore: { rules: fs.readFileSync("firestore.rules", "utf8") }
  });
});

after(async () => {
  await env.cleanup();
});

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async context => {
    const db = context.firestore();
    await setDoc(doc(db, "users/admin-1"), {
      name: "Admin", role: "admin", active: true, branch: "all"
    });
    await setDoc(doc(db, "users/employee-jalal"), {
      name: "Employee Jalal", role: "employee", active: true, branch: "جلال"
    });
    await setDoc(doc(db, "users/employee-aqsa"), {
      name: "Employee Aqsa", role: "employee", active: true, branch: "الأقصى"
    });
    await setDoc(doc(db, "users/inactive-1"), {
      name: "Inactive", role: "employee", active: false, branch: "جلال"
    });
    await setDoc(doc(db, "customers/customer-jalal"), {
      name: "Patient Jalal", branch: "جلال"
    });
    await setDoc(doc(db, "customers/customer-aqsa"), {
      name: "Patient Aqsa", branch: "الأقصى"
    });
    await setDoc(doc(db, "payroll/payroll-1"), {
      staffName: "Employee Jalal", branch: "جلال"
    });
  });
});

const adminDb = () => env.authenticatedContext("admin-1").firestore();
const jalalDb = () => env.authenticatedContext("employee-jalal").firestore();
const aqsaDb = () => env.authenticatedContext("employee-aqsa").firestore();
const inactiveDb = () => env.authenticatedContext("inactive-1").firestore();

test("administrator can read and manage records across branches", async () => {
  const db = adminDb();
  await assertSucceeds(getDoc(doc(db, "customers/customer-aqsa")));
  await assertSucceeds(setDoc(doc(db, "payroll/payroll-2"), { branch: "النص" }));
});

test("employee can read only records from their own branch", async () => {
  const db = jalalDb();
  await assertSucceeds(getDoc(doc(db, "customers/customer-jalal")));
  await assertFails(getDoc(doc(db, "customers/customer-aqsa")));
});

test("branch-scoped query is permitted and cross-branch query is rejected", async () => {
  const db = jalalDb();
  await assertSucceeds(getDocs(query(collection(db, "customers"), where("branch", "==", "جلال"))));
  await assertFails(getDocs(collection(db, "customers")));
});

test("employee can create and update own-branch records but cannot move them", async () => {
  const db = jalalDb();
  const ref = doc(db, "sales/sale-1");
  await assertSucceeds(setDoc(ref, { branch: "جلال", amount: 100 }));
  await assertSucceeds(updateDoc(ref, { amount: 120 }));
  await assertFails(updateDoc(ref, { branch: "الأقصى" }));
  await assertFails(setDoc(doc(db, "sales/sale-2"), { branch: "الأقصى" }));
});

test("employee cannot read or write administrator-only collections", async () => {
  const db = jalalDb();
  await assertFails(getDoc(doc(db, "payroll/payroll-1")));
  await assertFails(setDoc(doc(db, "staff/staff-2"), { branch: "جلال" }));
  await assertFails(setDoc(doc(db, "branches/branch-2"), { branch: "جلال" }));
});

test("employee cannot create or read finance records", async () => {
  const db = jalalDb();
  await assertFails(setDoc(doc(db, "finance/expense-1"), {
    branch: "جلال", kind: "مصروف", amount: 50
  }));
  await assertFails(getDoc(doc(db, "finance/finance-existing")));
});

test("only administrators can delete business records", async () => {
  const db = jalalDb();
  await assertFails(deleteDoc(doc(db, "customers/customer-jalal")));
  await assertSucceeds(deleteDoc(doc(adminDb(), "customers/customer-jalal")));
});

test("attendance is limited to the employee's own identity and branch", async () => {
  const db = jalalDb();
  await assertSucceeds(setDoc(doc(db, "attendance/employee-jalal-day"), {
    uid: "employee-jalal", branch: "جلال", date: "2027-01-02"
  }));
  await assertFails(setDoc(doc(db, "attendance/other-user-day"), {
    uid: "employee-aqsa", branch: "جلال", date: "2027-01-02"
  }));
  await assertFails(getDoc(doc(db, "attendance/employee-aqsa-day")));
});

test("inactive users and unknown collections are denied", async () => {
  await assertFails(getDoc(doc(inactiveDb(), "customers/customer-jalal")));
  await assertFails(getDoc(doc(jalalDb(), "unapproved/private-record")));
});

test("employees cannot read another user's profile", async () => {
  const db = jalalDb();
  await assertSucceeds(getDoc(doc(db, "users/employee-jalal")));
  await assertFails(getDoc(doc(db, "users/employee-aqsa")));
});
