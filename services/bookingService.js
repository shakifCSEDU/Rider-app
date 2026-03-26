const bookingRepository = require('../repositories/bookingRepository');

const BASIC_FARE = 50;
const RATE_PER_KM = 12;


const createBooking = async ({passengerId,source,destination}) => {
    const distance = 10;

    const fare = BASIC_FARE * (distance * RATE_PER_KM);
    const bookingData = {
        passenger: passengerId,
        source,
        destination,
        fare,
        status: 'pending',
        distance
    }
    return bookingRepository.createBooking(bookingData);

}
module.exports = {createBooking};