import { faker } from '@faker-js/faker';

export class RandomDataGenerator {

    static generateRandomFirstName(): string {
        return faker.person.firstName().replace(/[^a-zA-Z]/g, '');
    }

    static generateRandomLastName(): string {
        return faker.person.lastName().replace(/[^a-zA-Z ]/g, '');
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

    static generateRandomValidAmount(min: number, max: number): string {
        return faker.number.int({ min, max }).toString();
    }

}