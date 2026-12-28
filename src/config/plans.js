const MB = 1024 * 1024

const plans = {
    free: {
        maxprojects: 1,
        maxFilsize: 10 * MB,
        maxTotalstorage: 50 * MB
    },
    paid: {
        maxprojects: null,
        maxFilsize: null,
        maxTotalstorage: null
    }
}
module.exports=plans