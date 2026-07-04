export const validateEmail = ( email ) => {
    if(!email) return "Email is required"
    const regext = /^[^\]s@]+@[^\s@]+\.[^\s@]+$/
    if(!regext.test(email)) return "Please enter a valid email address"
    return ""
}

export const validatePassword = (password) => {
    if (!password) return "password is required"
    
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if(!regex.test(password))
        return "password must be at least 8 characters, including one uppercase letter, one number, and one special character"

    return ""
}

export const required = (value, field) => {
    if(!value) return `${field} is required`
}