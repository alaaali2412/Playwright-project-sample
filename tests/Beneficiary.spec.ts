import { test, expect } from '../src/pages/Cashflow/pageObjectManager';
import { generateRandomSaudiIban } from '../src/utils/saudiIbanHelper';
import { RandomDataGenerator } from '../src/utils/RandomDataGenerator';
import testdata from '../src/testData/userCredentials';

test.describe('Beneficiary Tests @BeneficiaryFeature', () => {

    test.use({ storageState: 'auth/login.json' });

    test.beforeEach(async ({ sidebarPage, dashboardPage, beneficiariesPage }) => {

        await test.step('change language on Dashboard page', async () => {
            await sidebarPage.switchPageLanguage();
        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await dashboardPage.verifyDashboardPageIsDisplayed();
        });
        await test.step('Navigate to Beneficiary Page', async () => {
            await sidebarPage.navigateToBeneficiaries();
        });
        await test.step('Verify Beneficiary Page is Displayed', async () => {
            await beneficiariesPage.verifyBeneficiaryPageIsDisplayed();
        });
    });

    test('EE-1847 EE-1849 EE-1851 EE-1852 EE-1858 EE-1859 EE-1860 EE-1861 EE-1864 EE-1935 EE-1946 EE-1950 EE-1951 EE-1954 Add Beneficiary Validation Flow @AddBeneficiary',
        async ({ beneficiariesPage, otpPage }) => {

            await test.step('Add New Beneficiary', async () => {
                await beneficiariesPage.addNewBeneficiary();
            });
            await test.step('Fill Invalid Beneficiary Name', async () => {
                await beneficiariesPage.fillBeneficiaryName(testdata.InvalidBeneficiaryName);
            });
            await test.step('Assert Wrong Name Error Message is Displayed', async () => {
                await beneficiariesPage.assertWrongNameErrorMessage();
            });
            await test.step('Fill Invalid Beneficiary IBAN', async () => {
                await beneficiariesPage.fillBeneficiaryIban(testdata.InvalidBeneficiaryIban);
            });
            await test.step('Assert Wrong IBAN Error Message is Displayed', async () => {
                await beneficiariesPage.assertWrongIbanErrorMessage();
            });
            await test.step('Assert Save Button is Dimmed', async () => {
                await beneficiariesPage.assertDimmedSaveButton();
            });
            await test.step('Fill Valid Beneficiary Name', async () => {
                await beneficiariesPage.fillBeneficiaryName(RandomDataGenerator.generateRandomFirstName());
            });
            await test.step('Fill Valid Beneficiary IBAN', async () => {
                await beneficiariesPage.fillBeneficiaryIban(generateRandomSaudiIban());
            });

            await test.step('Success IBAN Validation Message is Displayed', async () => {
                await beneficiariesPage.successIbanValidation(testdata.ValidOTP);
            });

            await test.step('Save Beneficiary', async () => {
                await beneficiariesPage.saveBeneficiary();
            });

            await test.step('Enter valid OTP to confirm adding beneficiary', async () => {
                await otpPage.verifyOtpWindowIsDisplayed();
                await otpPage.setOtp(testdata.ValidOTP);
            });

            await test.step('Verify Beneficiary Added Successfully', async () => {
                await beneficiariesPage.verifyBeneficiaryAddedSuccessfully();
            });

        });

    test('EE-1904 EE-1908 EE-1909 View Beneficiary @ViewBeneficiary',
        async ({ beneficiariesPage, viewBeneficiaryPage, paymentDetailsPage }) => {

            await test.step('Open Beneficiary Details', async () => {
                await beneficiariesPage.openBeneficiaryDetails(beneficiariesPage.viewedBeneficiary);
            });

            await test.step('Verify Beneficiary Details are Displayed', async () => {
                await viewBeneficiaryPage.verifyViewBeneficiaryPageIsDisplayed();
            });

            await test.step('Click Send Money Button', async () => {
                await viewBeneficiaryPage.clickSendMoneyButton();
            });

            await test.step('Verify Send Money Page is Displayed', async () => {
                await paymentDetailsPage.assertReceiverBeneficiaryNameAppearsInPaymentDetails();
            });

        });

    test('EE-1920 EE-1921 EE-1922 Valid Delete Beneficiary @ValidDeleteBeneficiary',
        async ({ beneficiariesPage, viewBeneficiaryPage }) => {

            await test.step('Open Beneficiary Details', async () => {
                await beneficiariesPage.openBeneficiaryDetails(beneficiariesPage.deletedBeneficiary);
            });

            await test.step('Verify Beneficiary Details are Displayed', async () => {
                await viewBeneficiaryPage.verifyViewBeneficiaryPageIsDisplayed();
            });

            await test.step('Delete Beneficiary', async () => {
                await viewBeneficiaryPage.deleteBeneficiary();
            });

            await test.step('Confirm Delete Beneficiary', async () => {
                await viewBeneficiaryPage.confirmDeleteBeneficiary();
            });

            await test.step('Verify Beneficiary Deleted Successfully', async () => {
                await viewBeneficiaryPage.verifyBeneficiaryDeletedSuccessfully();
            });

        });

    test('EE-1920 EE-1921 EE-1922 Invalid Delete Beneficiary @InvalidDeleteBeneficiary',
        async ({ beneficiariesPage, viewBeneficiaryPage }) => {

            await test.step('Open Beneficiary Details', async () => {
                await beneficiariesPage.openBeneficiaryDetails(beneficiariesPage.viewedBeneficiary);
            });

            await test.step('Verify Beneficiary Details are Displayed', async () => {
                await viewBeneficiaryPage.verifyViewBeneficiaryPageIsDisplayed();
            });

            await test.step('Delete Beneficiary', async () => {
                await viewBeneficiaryPage.deleteBeneficiary();
            });

            await test.step('Confirm Delete Beneficiary', async () => {
                await viewBeneficiaryPage.confirmDeleteBeneficiary();
            });

            await test.step('Verify Beneficiary Cant be deleted', async () => {
                await viewBeneficiaryPage.verifyBeneficiaryNotDeleted();
            });

        });

    test('EE-1938 EE-1939 EE-1940 EE-1941 Search Beneficiary @SearchBeneficiary', async ({ beneficiariesPage }) => {
        const [name, accountTitle, bankName, iban] = await beneficiariesPage.getFirstBeneficiaryData();
        const searchCases = [
            { value: iban, type: 'iban', label: 'IBAN' },
            { value: name, type: 'name', label: 'Name' },
            { value: bankName, type: 'bankName', label: 'Bank Name' },
            { value: accountTitle, type: 'accountTitle', label: 'Account Title' },
        ];

        for (const { value, type, label } of searchCases) {
            await test.step(`Search by ${label}`, async () => {
                await beneficiariesPage.searchBeneficiary(value);
                await beneficiariesPage.assertSearchResult(value, type);
            });
        }
    });

});