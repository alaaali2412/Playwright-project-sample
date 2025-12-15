import { faker } from '@faker-js/faker';
//import { Page } from '@playwright/test';

export class RandomDataGenerator {

    static generateRandomFirstName(): string {
        return faker.person.firstName();
    }

    static generateRandomLastName(): string {
        return faker.person.lastName();
    }

    static generateRandomEmail(): string {
        return faker.internet.email();
    }

    static generateRandomNumber(number: number): string {
        return faker.string.numeric(number);
    }

    static generateRandomCompanyName(): string {
        return faker.company.name();

    }
}