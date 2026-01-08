import { test } from '../src/pages/setup/setupTest';
import { generateRandomSaudiIban } from '../src/utils/saudiIbanHelper';
import { RandomDataGenerator } from '../src/utils/RandomDataGenerator';
import beneficiarytestdata from '../src/testData/Cashflow/beneficiaryData';
import usertestdata from '../src/testData/Cashflow/userCredentials';
import { ensureLoggedIn } from '../src/utils/auth';

test.describe('Beneficiary Tests @BeneficiaryFeature', () => {

    test.use({ storageState: 'auth/login.json' });

    test.beforeEach(async ({ pom }) => {
        await ensureLoggedIn(pom);
        await test.step('change language on Dashboard page', async () => {
            await pom.sidebarPage.switchPageLanguage();
        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await pom.dashboardPage.verifyDashboardPageIsDisplayed();
        });
        await test.step('Navigate to Beneficiary Page', async () => {
            await pom.sidebarPage.navigateToBeneficiaries();
        });
        await test.step('Verify Beneficiary Page is Displayed', async () => {
            await pom.beneficiariesPage.verifyBeneficiaryPageIsDisplayed();
        });
    });

    test('EE-1847 EE-1849 EE-1851 EE-1852 EE-1858 EE-1859 EE-1860 EE-1861 EE-1864 EE-1935 EE-1946 EE-1950 EE-1951 EE-1954 Add Beneficiary Validation Flow @AddBeneficiary',
        async ({ pom }) => {

            await test.step('Add New Beneficiary', async () => {
                await pom.beneficiariesPage.addNewBeneficiary();
            });
            await test.step('Fill Invalid Beneficiary Name', async () => {
                await pom.beneficiariesPage.fillBeneficiaryName(beneficiarytestdata.InvalidBeneficiaryName);
            });
            await test.step('Assert Wrong Name Error Message is Displayed', async () => {
                await pom.beneficiariesPage.assertWrongNameErrorMessage();
            });
            await test.step('Fill Invalid Beneficiary IBAN', async () => {
                await pom.beneficiariesPage.fillBeneficiaryIban(beneficiarytestdata.InvalidBeneficiaryIban);
            });
            await test.step('Assert Wrong IBAN Error Message is Displayed', async () => {
                await pom.beneficiariesPage.assertWrongIbanErrorMessage();
            });
            await test.step('Assert Save Button is Dimmed', async () => {
                await pom.beneficiariesPage.assertDimmedSaveButton();
            });
            await test.step('Fill Valid Beneficiary Name', async () => {
                await pom.beneficiariesPage.fillBeneficiaryName(RandomDataGenerator.generateRandomFirstName());
            });
            await test.step('Fill Valid Beneficiary IBAN', async () => {
                await pom.beneficiariesPage.fillBeneficiaryIban(generateRandomSaudiIban());
            });

            await test.step('Success IBAN Validation Message is Displayed', async () => {
                await pom.beneficiariesPage.successIbanValidation(usertestdata.ValidOTP);
            });

            await test.step('Save Beneficiary', async () => {
                await pom.beneficiariesPage.saveBeneficiary();
            });

            await test.step('Enter valid OTP to confirm adding beneficiary', async () => {
                await pom.otpPage.verifyOtpWindowIsDisplayed();
                await pom.otpPage.setOtp(usertestdata.ValidOTP);
            });

            await test.step('Verify Beneficiary Added Successfully', async () => {
                await pom.beneficiariesPage.verifyBeneficiaryAddedSuccessfully();
            });

        });

    test('EE-1904 EE-1908 EE-1909 View Beneficiary @ViewBeneficiary',
        async ({ pom }) => {

            await test.step('Open Beneficiary Details', async () => {
                await pom.beneficiariesPage.openBeneficiaryDetails(pom.beneficiariesPage.viewedBeneficiary);
            });

            await test.step('Verify Beneficiary Details are Displayed', async () => {
                await pom.viewBeneficiaryPage.verifyViewBeneficiaryPageIsDisplayed();
            });

            await test.step('Click Send Money Button', async () => {
                await pom.viewBeneficiaryPage.clickSendMoneyButton();
            });

            await test.step('Verify Send Money Page is Displayed', async () => {
                await pom.paymentDetailsPage.assertReceiverBeneficiaryNameAppearsInPaymentDetails();
            });

        });

    test('EE-1920 EE-1921 EE-1922 Valid Delete Beneficiary @ValidDeleteBeneficiary',
        async ({ pom }) => {

            await test.step('Open Beneficiary Details', async () => {
                await pom.beneficiariesPage.openBeneficiaryDetails(pom.beneficiariesPage.deletedBeneficiary);
            });

            await test.step('Verify Beneficiary Details are Displayed', async () => {
                await pom.viewBeneficiaryPage.verifyViewBeneficiaryPageIsDisplayed();
            });

            await test.step('Delete Beneficiary', async () => {
                await pom.viewBeneficiaryPage.deleteBeneficiary();
            });

            await test.step('Confirm Delete Beneficiary', async () => {
                await pom.viewBeneficiaryPage.confirmDeleteBeneficiary();
            });

            await test.step('Verify Beneficiary Deleted Successfully', async () => {
                await pom.viewBeneficiaryPage.verifyBeneficiaryDeletedSuccessfully();
            });

        });

    test('EE-1920 EE-1921 EE-1922 Invalid Delete Beneficiary @InvalidDeleteBeneficiary',
        async ({ pom }) => {

            await test.step('Open Beneficiary Details', async () => {
                await pom.beneficiariesPage.openBeneficiaryDetails(pom.beneficiariesPage.viewedBeneficiary);
            });

            await test.step('Verify Beneficiary Details are Displayed', async () => {
                await pom.viewBeneficiaryPage.verifyViewBeneficiaryPageIsDisplayed();
            });

            await test.step('Delete Beneficiary', async () => {
                await pom.viewBeneficiaryPage.deleteBeneficiary();
            });

            await test.step('Confirm Delete Beneficiary', async () => {
                await pom.viewBeneficiaryPage.confirmDeleteBeneficiary();
            });

            await test.step('Verify Beneficiary Cant be deleted', async () => {
                await pom.viewBeneficiaryPage.verifyBeneficiaryNotDeleted();
            });

        });

    test('EE-1938 EE-1939 EE-1940 EE-1941 Search Beneficiary @SearchBeneficiary', async ({ pom }) => {
        const [name, accountTitle, bankName, iban] = await pom.beneficiariesPage.getFirstBeneficiaryData();
        const searchCases: { value: string; type: "iban" | "name" | "bankName" | "accountTitle"; label: string }[] = [
            { value: iban, type: 'iban', label: 'IBAN' },
            { value: name, type: 'name', label: 'Name' },
            { value: bankName, type: 'bankName', label: 'Bank Name' },
            { value: accountTitle, type: 'accountTitle', label: 'Account Title' },
        ];

        for (const { value, type, label } of searchCases) {
            await test.step(`Search by ${label}`, async () => {
                await pom.beneficiariesPage.searchBeneficiary(value);
                await pom.beneficiariesPage.assertSearchResult(value, type);
            });
        }
    });

});