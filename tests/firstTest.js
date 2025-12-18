const { Builder, By, Key } = require("selenium-webdriver");
const { expect } = require("chai"); 

describe("ToDo Application Automation", function () {
    let driver;

    before(async function () {
        driver = await new Builder().forBrowser("chrome").build();
        await driver.manage().setTimeouts({ implicit: 10000 }); 
    });

    
    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it("should add a new task to the list and verify it", async function () {
        const testTask = "Learn Selenium with JavaScript";

        // 1. Відкриваю сайт
        await driver.get("https://lambdatest.github.io/sample-todo-app/");

        // 2. Вводжу текст у поле
        await driver.findElement(By.id("sampletodotext")).sendKeys(testTask, Key.RETURN);

        // 3. Отримую текст останнього доданого елемента
        const lastTodoText = await driver.findElement(By.xpath("//li[last()]")).getText();

        // 4. Асерт (Перевірка)
        expect(lastTodoText).to.equal(testTask);
    });
});