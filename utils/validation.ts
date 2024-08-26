var regexObject = {
  phone: /\(?([0-9]{3})\)?([ .-]?)([0-9]{3})\2([0-9]{4})/,
  ios_unique_id: /[^a-zA-Z0-9]/g,
  email: /^[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]+)*@[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]+)*$/,
};
export const sanitizedUniqueId = (uniqueId: string) =>
  uniqueId.replace(regexObject.ios_unique_id, '');

export const phoneValadation = (phone: string) => {
  if (phone && !regexObject.phone.test(phone.replace(' ', ''))) {
    return false;
  } else {
    return true;
  }
};
export const emailValadation = (email: string) => {
  if (email && !regexObject.email.test(email.replace(' ', ''))) {
    return false;
  } else {
    return true;
  }
};
