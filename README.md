# Typo3 Extension :: usertools

A tool box for the self-service management of frontend users. Logged-in frontend users can maintain their own profile, change their password and change their email address (with confirmation). All other logged-in users see a searchable list of the frontend users, restricted by the privacy settings each user has chosen.

## Change log

Not every version listed here has been released. Especially during larger restructurings, intermediate steps are listed as versions of their own, so that it stays clear how the finally released state was reached.

* 5.3.0 :: UPD: **Behaviour change for new plugins:** the option "Send a confirmation link to the current address" of the plugin "Change email address" is now enabled by default, so a new plugin asks the current and the new address for confirmation. Existing plugins keep their saved setting. If you want the simple variant (only the new address confirms), disable the option in the plugin. The README explains the difference of both variants in the chapter "Change the email address".
* 5.2.1 :: FIX: The information mail to the current address (option "Send a confirmation link to the current address" disabled) no longer says that something has to be confirmed. It now says that a change to the new address was requested and still warns about unauthorized access.
* 5.2.0 :: UPD: The date "off duty until" can be edited in the backend and is evaluated: a user counts as off duty only while the flag is set and the date is empty or not yet over (user list and profile).
* 5.1.2 :: FIX: The mail template paths use numeric keys. With text keys, mails created by the TemplatedEmailFactory failed (TypeError) on sites with own e-mail paths, which includes sites using the set `typo3/email`.
* 5.1.1 :: CLN: The unused field `password_token` (left-over of the removed forgotten-password function) is removed (database field definition, TCA and the model methods `getPasswordToken()` / `setPasswordToken()`). The column stays in the database until you delete it in the database analyzer (Admin Tools > Maintenance > Analyze Database Structure).
* 5.1.0 :: UPD: The user list no longer needs jQuery: the quick search is plain JavaScript, so the extension does not ship or load jQuery any more. The quick search also accepts characters like `(` or `[` (before, they caused a JavaScript error). If you use own templates that rely on jQuery from this extension, include jQuery yourself.
* 5.0.15 :: FIX: Translations cleaned up. Texts that were missing are added: on English pages many labels, hints and messages of the profile, email change and user list were empty (they existed only in German), the heading above the portrait and the label of the upload field were empty in both languages, and the message for a failed confirmation mail was empty. The password hints in German no longer show `%%`. Typing errors and grammar are corrected in both languages, the German texts are gender-neutral ("angemeldete Personen" instead of "der Nutzer"), and "Absender" replaces "Sender". About 55 unused labels (left-overs of the removed login and forgotten-password functions and older versions) are removed. All language files use the XLIFF 1.2 format.
* 5.0.14 :: FIX: **Security:** The tokens of the confirmation links of the email change were time-based and could be guessed: they are now created with a cryptographically secure random generator (`random_bytes`) instead of `sha1(uniqid())`. A confirmation link with an empty token and an empty email address is rejected: before, it could remove the email address of another user who had no pending email change.
* 5.0.13 :: FIX: Edit profile: a click on the label of the phone number field and of the three privacy checkboxes selects the field (the label of "image internal" pointed to the email checkbox). Change email address: after a validation error the input field is marked as invalid (red) and no longer as valid (green). The plain-text version of the confirmation mail to the new email address shows the new address and contains a working confirmation link (before, the address was empty and the link failed with "token / email combination not found").
* 5.0.12 :: MTN: The Fluid templates no longer contain the (broken) XHTML doctype and the HTML head and body frame. The validation messages no longer contain an inline script (it never had an effect and caused the JavaScript error "$ is not defined"), so jQuery is only loaded for the user list.
* 5.0.11 :: MTN: The `composer.json` contains all metadata of the extension: title and description, keywords, the required PHP version and the used TYPO3 system extensions (extbase, fluid, frontend) and the entry `extra.typo3/cms.Package.providesPackages` (avoids a deprecation notice in TYPO3 14).
* 5.0.10 :: MTN: The domain models are excluded from the service registration (`Configuration/Services.yaml`).
* 5.0.9 :: CLN: The unused flag `allow_display_image_public` (image in the public area) is removed (database field definition, TCA, model and labels). The column stays in the database until you delete it in the database analyzer (Admin Tools > Maintenance > Analyze Database Structure).
* 5.0.8 :: DOC: The purpose of the flag "image may be used in the public area" (`allow_display_image_public`) is explained in the README and the labels of the flag say that it is about the use of the image by the editors.
* 5.0.7 :: DOC: Known issues: the field `currently_off_duty_until` is used by the extension `participants`.
* 5.0.6 :: FIX: The password rules work as described in the hint texts: at least 8 characters, one lower case letter, one capital letter, one digit and one special character (the old check contained an unescaped range in the character class, so a special character was not really required and lower case letters were not checked). The undefined field `currently_off_duty_from` is removed from the `fe_users` form.
* 5.0.5 :: MTN: All own PHP, JavaScript, CSS and TypoScript files carry the same copyright and license header.
* 5.0.4 :: DOC: The README describes all functions of the extension (plugins, privacy settings, the three variants of the email change, password rules, backend fields).
* 5.0.3 :: FIX: Controllers and service cleaned up for TYPO3 14: `FrontendUserService::getCurrentUser()` and `getCurrentUserUid()` return `null` instead of `false` if nobody is logged in (**API change for extensions that use the service**), deleting the portrait does not fail for not logged in users, the form of the email change does not use an undefined user, the left-over `debug()` call is removed, the action lists in the plugin configuration are cleaned up, the user list is sorted by the properties `lastName` and `firstName`.
* 5.0.2 :: UPD: The emails are created with the `TemplatedEmailFactory` (`FluidEmail` is internal in TYPO3 14) and the mailer is injected.
* 5.0.1 :: FIX: Plugin registration for TYPO3 14: `addPlugin()` is called with the new signature, the FlexForms are registered via `columnsOverrides` (instead of `addPiFlexFormValue()`) and the FlexForm XML files use the current format (no `TCEforms` wrapper, items with `label` only). The repository has an explicit method `findByNewEmailToken()` (magic `findBy...` methods do not exist in TYPO3 14 anymore).
* 5.0.0 :: UPD : **Breaking change:** Update to TYPO3 14.3 (TYPO3 13 is no longer supported) and bootstrap_package 16. The TypoScript of the plugins is provided only by the site set `cylancer/usertools` (activate it in the site configuration). The static template and the TypoScript constants are removed. The paths of own templates are now site settings (`usertools.view.templateRootPath`, `partialRootPath`, `layoutRootPath`). `ext_emconf.php` and `ext_tables.php` are removed (the version is part of the `composer.json`). The upgrade wizard and the automatic migration of the portraits from usertools 3.x are removed: an update from 3.x directly to 5.x is not supported (update to 4.x first).

<details>
<summary>Older versions (before 5.0.0)</summary>

* 4.3.0 :: CHK : User tools works with boostrap_package version 16.
* 4.2.2 :: FIX : Email change tutorial fixed - now for real.
* 4.2.1 :: FIX : Email change tutorial fixed.
* 4.2.0 :: ADD : When editing the profile, you can restrict the user's right to change their image.
* 4.1.4 :: FIX : The passwort change form works as expected.
* 4.1.3 :: CLN : Cleaning fe_users integration
* 4.1.2 :: UPD : Update (cleaning) TCA configuration
* 4.1.1 :: FIX : Fix the upgrade wizzard.
* 4.1.0 :: FIX/UPD : An email adresse change validates the current and the new email address.
* 4.0.0 :: UPD : Update to TYPO3 13.4.0
* 3.0.2 :: UPD : Update to bootstrap_package 14.0.0
* 3.0.1 :: FIX : fast search : result is displayed in the center of the screen.
* 3.0.0 :: UPD : Update to TYPO3 12.4.0
* 2.3.0 :: Fix : Repair the plugin configuration / registry.
* 2.2.2 :: Fix : List all users -> fix the layout of the fast search form
* 2.2.1 :: Update bootstrap_package dependency: Allows the version 13.
* 2.2.0 :: Removes the dependency on the news extension (Removes the newsletter scheduler task. You can use the cy_newsletter extension).
* 2.1.3 :: Add documentarion / change this icons.

</details>

## Requirements

* TYPO3 14.3.x
* PHP 8.2 or newer
* `bk2k/bootstrap-package` 16.x

## Limitations

* All plugins are only usable for logged-in frontend users, except the two confirmation plugins, which are opened via a link from an email. (The admin has to make sure that the other plugins are only available for logged-in users.)
* The email change needs a working mail transport of your TYPO3 installation.
* The portrait can be a JPEG or PNG file.
* An update from usertools 3.x directly to 5.x is not supported. Update to 4.x first.

## Installation

You can install the extension via the extensions module or via composer.json (package name `cylancer/usertools`).

Then update the database schema (Admin Tools > Maintenance > Analyze Database Structure) and flush all caches.

### Activate the site set

The TypoScript of the plugins is delivered as a site set. Open **Site Management > Sites**, edit your site and add the set **"User tools"** (`cylancer/usertools`) in the tab **Sets**.

If you have used an older version (before 5.0.0) that was included with the static template: remove the static template from your template record after you activated the set.

## Configuration

### The frontend user record

The extension adds a "User preferences" tab to the `fe_users` records:

* the privacy settings of the user (read-only for editors),
* the pending email change (new email, confirmed new email; read-only),
* the portrait,
* the flag **currently off duty** and the optional date **off duty until**, which can be set by the editors. A user counts as off duty while the flag is set and the date is empty or not yet over.

## Add the plugin to your website

![Select the frontend plugin.](./Documentation/images/screen-selectFrontendPlugin.png "Select the frontend plugin.")

| Plugin | Purpose |
| --- | --- |
| **Edit profile** | Phone number, portrait and privacy settings of the current user |
| **List users** | Searchable list of all frontend users with respect to the privacy settings |
| **Change email address** | Starts the email address change |
| **Confirm email change** | Confirmation page for the *current* email address (only for the two-step confirmation) |
| **Confirm new email** | Confirmation page for the *new* email address |
| **Change password** | Password change form |

### Plugin settings

#### Frontend plugin: user profiles preferences

* **Visbible frontend user groups** :: The plugin displays the group membership of the user, but only the selected groups.
* **User can change the own image** :: Is the user allowed to change their image? (Replace or delete)
* **Storage folder for the user image** :: All user pictures are saved in specified folder.

#### Frontend plugin: Email address change form

* **Redirection link after successful e-mail change** :: The user gets a address confirm mail with a link (is the email adress correct?). The link refers to the specified page. Important: The page must contain the email confirm plugin.
* **Sender name** :: is the sender name from the address confirm mail.
* **Sender email address** :: is the sender email address from the address confirm mail.
* **Send a confirmation link to the current address** :: see "Change the email address" below: enabled (default for new plugins) = two-step confirmation (current and new address), disabled = the current address is only informed.

#### Frontend plugin: Confirm the email change

Only used if the option "send a confirmation link to the current address" is enabled. Place it on a public page, this page receives the link of the first mail.

* **Redirection link after successful e-mail change** :: the page with the "Confirm the new email" plugin.
* **Sender name** and **Sender email address** :: sender of the follow-up confirmation mail.

#### Frontend plugin: Confirm the new email

You do not have any plugin specific settings. You only need to place this plugin on a public page to confirm the new email address.

#### Frontend plugin: Password change form

You do not have any plugin specific settings.

#### Frontend plugin: User listing

* **Can always view the phone numbers** :: All frontend user with this group membershhip can always look the phone numbers.
* **Can view the currenty off duty flag** :: All frontend user with this group membershhip can always look the "currenty off duty" flag.
* **Visbible frontend user groups** :: The plugin displays the group membership of the user, but only the selected groups.
* **Alternative link if the user has not public his email address** :: This is displayed if the user has set private the own email.

### Own templates

You can override the plugin templates with the settings of the site set (Site Management > Sites > Settings, category "User tools"): `usertools.view.templateRootPath`, `usertools.view.partialRootPath` and `usertools.view.layoutRootPath`. These folders are used additionally to the folders of the extension.

The mail templates are registered under `$GLOBALS['TYPO3_CONF_VARS']['MAIL']` (`templateRootPaths`, `layoutRootPaths`, `partialRootPaths`) with the keys `cy_usertools_confirmemail` and `cy_usertools_confirmemailchange`. To override them, add your own paths with a higher key.

## Using

### Edit profile

* Shows the name of the user (read-only).
* The user can edit the **phone number**.
* The user can upload, replace and delete the **portrait** (JPEG or PNG). The file is saved as `<username>.<extension>` in the configured folder; a previous portrait is replaced. The portrait function can be switched off in the plugin, so that the user can only see the portrait.
* **Privacy settings:** the user decides whether the phone number, the email address and the portrait are visible for the other users in the user list.
* Shows the group memberships (including inherited subgroups) of the user, but only the groups selected in the plugin, and the "currently off duty" flag if it is set.

### List users

* Lists all frontend users ordered by last name and first name. Only logged-in users get the list.
* Each entry shows the portrait (if the user allows it; otherwise a placeholder image), the name, the visible group memberships, the email address and the phone number.
* **Email address:** only displayed if the user allows it; otherwise "not public" is displayed, optionally as a link to an alternative page (e.g. a contact form).
* **Phone number:** displayed if the user allows it *or* if the viewer is a member of the configured group (see plugin settings).
* **Currently off duty:** the flag is only displayed for the members of the configured group.
* **Fast search:** a search field scrolls the list to the first user whose name matches (also with the Enter key).

### Change the email address

The change is always confirmed with a token that is sent by email. The sender and the target pages are set in the plugin. The new address is rejected if it is empty, not a valid address, equal to the current address or already used by another active user.

* **The user has no email address yet:** a confirmation mail with a link is sent to the new address. After the click the address is stored.
* **The user has an email address and "send a confirmation link to the current address" is enabled:** first a mail with a link is sent to the *current* address. After this click, a second mail with a link is sent to the *new* address. After the second click the address is changed.
* **The user has an email address and the option is disabled:** the current address only gets an information mail (without a link), the new address gets the confirmation link.

**Which variant should you choose?** Confirming at the new address always proves that the new address works and belongs to the user. The two-step variant (default) additionally protects the account: someone who takes over an open session cannot redirect the address to a mailbox of their own, because the real owner of the current address has to click the link first. The price is that users who no longer have access to their old address cannot change it themselves, an administrator has to change it in the backend. Choose the simple variant only if an account takeover causes little harm (for example an internal site) or many users lose their old address. In the simple variant the owner of the current address is only warned and cannot stop the change.

### Change the password

* The user enters the new password twice.
* The password is rejected if it equals the old one, if the confirmation differs or if the password rules are not fulfilled: at least 8 characters, at least one lower case letter, one capital letter, one digit and one special character ( !#+-_"/§$%&()[]{} ).
* The password is saved with the configured frontend password hashing.

## Known issues

None known.

