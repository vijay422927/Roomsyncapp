class Apierror extends Error {
    constructor(
        message = "something went wrong",
        statuscode,
        errors = []
    ) {
        super(message);
        this.message = message;
        this.statuscode = statuscode;
        this.data = null;
        this.success = false;

    }
}
export {Apierror};