import { $ } from '@wdio/globals'
import Page from './page.js';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class SecurePage extends Page {
    /**
     * define selectors using getter methods
     */
    get appLogo () {
        return $('.app_logo');
    }
    get lockedError () {
        return $('[data-test="error"]');
    }
    get invalidError () {
        return $('[data-test="error"]');
    }
}

export default new SecurePage();
