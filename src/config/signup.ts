// The launch-list sign-up: the ONE place that says where it goes.
//
// Today it posts to Web3Forms, which emails each sign-up to the LJP Records
// inbox (the same access key as the LJP Records contact form). The key is
// public by design: it can only send mail to that inbox.
//
// To swap in an email-list service later (one with double opt-in and an
// unsubscribe link in every email), change `endpoint` and `fields` to what it
// expects, update the privacy policy, and keep the field names the form sends
// (`email`, `plugins`, and one `plugin_*` checkbox per product), or map them
// here. SignupForm.astro reads nothing else. See README → "Sign-up".
export const SIGNUP = {
  provider: 'Web3Forms',
  /** Where the form posts (with or without JavaScript). */
  endpoint: 'https://api.web3forms.com/submit',
  /** Hidden fields sent with every sign-up. */
  fields: {
    access_key: 'bccb521f-4b16-413b-913e-7887b6f2bac7',
    subject: 'Windward Audio launch list',
    from_name: 'windwardaudio.ca',
  },
  /** Web3Forms' spam honeypot: a checkbox real people never see or tick. */
  honeypot: 'botcheck',
  /** Without JavaScript the provider redirects here after a sign-up. */
  thanksPath: '/thanks',
  /** The provider's privacy policy, linked from /legal/privacy. */
  privacyUrl: 'https://web3forms.com/privacy',
} as const;
