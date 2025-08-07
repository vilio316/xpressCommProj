const mongoose = require('mongoose')

const reviewSchema = mongoose.Schema({
    name: {type: String, required: true},
    rating: {type: Number, required: true},
    comment: {type: String, required: true},
    user: {
        type: mongoose.Schema.Types.ObjectId, required: true, ref: "user"
    }
});



const productModel = mongoose.Schema(
    {
    name: {type: String, required: true},
    desc: {type: String, required: true},
    rating:{type: String, required: true, default: 0},
    price: {type: Number, required: true},
    id: {type: Number, required: true},

    reviews: [reviewSchema],

}
)

module.exports = mongoose.model("product", productModel)