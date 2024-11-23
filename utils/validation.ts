var regexObject = {
  phone: /^[0-9]{7,10}$/,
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
export const phoneInputValidation = (phone: string) => {
  const onlyNumbersRegex = /^[0-9]*$/; // Matches only numbers (no spaces or other characters)

  if (phone && !onlyNumbersRegex.test(phone)) {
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
