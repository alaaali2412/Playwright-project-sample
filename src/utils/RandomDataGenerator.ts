import { faker } from '@faker-js/faker';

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

    static generateRandomValidAmount(): string {
        return faker.number.float({min: 0.1, max: 75000}).toString();
    }

}