var regexObject = {
  phone: /\(?([0-9]{3})\)?([ .-]?)([0-9]{3})\2([0-9]{4})/,
};

export const phoneValadation = (phone: string) => {
  if (phone && !regexObject.phone.test(phone.replace(' ', ''))) {
    return false;
  } else {
    return true;
  }
};
