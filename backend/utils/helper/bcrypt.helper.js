const bcrypt = require('bcrypt');
const { error } = require('console');

const hash = async (value) => {
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedValue = await bcrypt.hash(value, salt);
        return hashedValue;
    } catch (err) {
        throw new error('Hashing failed');
    }   

};


const hashCompare = (originalValue, hash) => {
    try {
        return bcrypt.compare(originalValue, hash);
    } catch (err) {
        throw new error('Hash comparison failed');
    }
    
};
module.exports = { hash, hashCompare };
