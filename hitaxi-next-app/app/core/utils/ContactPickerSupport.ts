export const isContactPickerSupported = () => {
  return 'contacts' in navigator && 'ContactsManager' in window;
};
