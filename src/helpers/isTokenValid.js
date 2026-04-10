function isTokenValid(expDate){
    // check hier of de expiration date van de token nog geldig is
    return expDate * 1000 > Date.now();
}

export default isTokenValid;