import DOMPurify  from 'isomorphic-dompurify'

/**Sanitize user input for safely displaying it to the user avoiding
 * XSS on the frontend.
 * @returns {string} The sanitized string, safe to be used and saved.
 */
export const sanitizeUserInput = (dirtyInput: string) => {
  return DOMPurify.sanitize(dirtyInput)
}