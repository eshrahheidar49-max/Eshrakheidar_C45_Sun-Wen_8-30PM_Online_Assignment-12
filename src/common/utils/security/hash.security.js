// ✅ غيري الاسم لـ hashPassword و comparePassword
import bcrypt from "bcrypt";
export const hashPassword = ({ plain_text, saltRounds }) => {
  if (!plain_text || !saltRounds) {
    throw new Error("Missing plain_text or saltRounds for hashing");
  }
  return bcrypt.hashSync(plain_text, saltRounds);
};

export function comparePassword({ plain_text, cipher_text } = {}) {
  if (!plain_text || !cipher_text) {
    throw new Error("data and hash arguments required");
  }
  return bcrypt.compareSync(plain_text, cipher_text);
}