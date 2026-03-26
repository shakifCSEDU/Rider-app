const passengerService = require('../services/passengerService');
const bookingService = require('../services/bookingService');

async function createBooking(req, res) {
    try{
        const {source,destination} = req.body;
        // create a booking > persist a booking object in mongo db
        const booking = await bookingService.createBooking({
            passengerId: req.user._id,
            source: source,
            destination: destination
        });
        // find nearby driver >> using redis DB

        // notify the nearby drivers

    }catch (error){

    }
}
module.exports = {createBooking}