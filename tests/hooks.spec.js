import test from "@playwright/test";

test.beforeAll("task1", async () => { //this test run before all test cases in test file

    console.log("Running task 1")
    console.log("test1 run before all test ")
})

test.afterAll("task2", async () => {

    console.log("Running task 2")
    console.log("test 2 run after all test cases in file")
})

test.afterEach("task3", async () => {

    console.log("Running task 3")
    console.log("runs after each test cases in file")
})

test.beforeEach("task4", async () => {

    console.log("Running task 4")
    console.log ("run before each test cases in file")
})

test("task5", async () => {

    console.log("Running task 5")
})

test("Normal testcase 1", async () => {

    console.log("Running tetscase 1")
})

test("Normal testcase 2", async () => {

    console.log("Running testcase 2")
})


test("normal testcase3", async () => {

    console.log ("Running test case 3")
})