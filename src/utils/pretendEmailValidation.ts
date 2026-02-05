export type Valid = { valid: true };
export type Invalid = { valid: false; invalidReason: string };
export type MaybeValid = Valid | Invalid;

const emailValidation = async (email: unknown) => {
  return new Promise<MaybeValid>((res, rej) => {
    setTimeout(() => {
      if (typeof email === "string") {
        if (email.includes("@")) {
          res({ valid: true });
        } else {
          res({ valid: false, invalidReason: 'Does not contain "@"' });
        }
      }

      rej("String must be supplied");
    }, 100);
  });
};

export default emailValidation;
