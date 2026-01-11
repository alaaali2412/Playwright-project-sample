import userCredentials from '../testData/Cashflow/userCredentials';
import { wait } from '../utils/reusables';


export async function ensureLoggedIn(pom) {
    await wait.waitForNetworkIdle(pom.page);
    if (pom.page.url().includes('/login')) {
        console.log('🔁 StorageState invalid → logging in');
        await pom.loginPage.loginWithCredentials(pom.loginPage, userCredentials.ValidEmail, userCredentials.ValidPassword);
        await pom.otpPage.verifyOtpPageIsDisplayed();
        await pom.otpPage.setOtp(userCredentials.ValidOTP);
        await pom.dashboardPage.verifyDashboardPageIsDisplayed();
        await pom.loginPage.saveStorageState();
        console.log('✅ Logged in and StorageState saved');
    } else {
        console.log('✅ StorageState valid → already logged in');
    }
}
