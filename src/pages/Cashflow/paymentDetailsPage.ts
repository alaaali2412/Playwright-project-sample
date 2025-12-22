import { Locator, Page, expect,test } from "@playwright/test";

export class PaymentDetailsPage {
    readonly page: Page;
    private locale: string;
    readonly receiverBeneficiaryName: Locator;



    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.receiverBeneficiaryName = page.getByTestId('move-money-beneficiary-name');
    }
   
   async assertReceiverBeneficiaryNameAppearsInPaymentDetails() {
        await expect(this.receiverBeneficiaryName).toBeVisible();
    } 

}
