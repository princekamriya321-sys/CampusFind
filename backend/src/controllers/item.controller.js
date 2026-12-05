import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Item } from "../models/item.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

const createItem = asyncHandler(async(req,res) =>{
    // 1. Destructure title, description, type, category, location from req.body

    // 2. Validate that none of these fields are empty (use .some() and throw ApiError 400)

    // 3. Get the local file path of the uploaded image from req.file?.path
    //    If no image path exists, throw ApiError 400 ("Item image is required")

    // 4. Upload the local image to Cloudinary using await uploadOnCloudinary(imageLocalPath)
    //    Check if uploadedImage?.url exists; if not, throw ApiError 500

    // 5. Create the item document in MongoDB using await Item.create({ ... })
    //    Remember to pass image: uploadedImage.url and owner: req.user._id

    // 6. Return a 201 response using new ApiResponse(201, item, "Item reported successfully")
    const { title, description, type, category, location } = req.body;
    if ([title, description, type, category, location].some((f) => !f || f.trim() === "")) {
        throw new ApiError(400, "All fields are required");
    }
    const imageLocalPath = req.file?.path;
    if(!imageLocalPath){
        throw new ApiError(400, "Item image is required");
    }
    const uploadedImage = await uploadOnCloudinary(imageLocalPath);
    if (!uploadedImage?.url) {
        throw new ApiError(500, "Failed to upload image to Cloudinary");
    }
    const item = await Item.create({
        title,
        description,
        type,
        category,
        location,
        image: uploadedImage.url,
        owner: req.user._id,
    });
    return res
        .status(201)
        .json(new ApiResponse(201, item, "Item reported successfully"));
});

const getAllItems = asyncHandler(async (req, res) => {
    // 1. Extract type, category, and search from req.query

    // 2. Initialize an empty object: const filter = {};

    // 3. If type exists and is not "all", set filter.type = type

    // 4. If category exists and is not "all", set filter.category = category

    // 5. If search exists and search.trim() !== "", add a $or array to filter:
    //    Match search against title, description, or location using { $regex: search, $options: "i" }

    // 6. Query MongoDB: await Item.find(filter)
    //    Chain .populate("owner", "fullName email phone") and .sort({ createdAt: -1 })

    // 7. Return 200 status with new ApiResponse(200, items, "Items fetched successfully")
    const{type,category, search} = req.query;
    const filter = {};
    if(type && type != "all"){
        filter.type = type;
    }
    if(category && category != "all"){
        filter.category = category;
    }
    if(search && search.trim() !== ""){
        filter.$or = [
            {title: {$regex: search, $options: "i"}},
            {description: {$regex: search, $options: "i"}},
            {location: {$regex: search, $options: "i"}},
        ]
    }
    const items = await Item.find(filter)
        .populate("owner", "fullName email phone")
        .sort({ createdAt: -1 });
        
    return res
        .status(200)
        .json(new ApiResponse(200, items, "Items fetched successfully"));
});

const getItemById = asyncHandler(async (req, res) => {
    // get item id from req.params
    // find item in db & populate owner contact info
    // check if item exists
    // return res
    const item = await Item.findById(req.params.id).populate("owner","fullName email phone");
     if (!item) {
        throw new ApiError(404, "Item not found");
    }
    return res
        .status(200)
        .json(new ApiResponse(200, item, "Item fetched successfully"));
});
const getMyItems = asyncHandler(async (req, res) => {
    // find items where owner === req.user._id
    // sort newest first
    // return res

    const items = await Item.find({ owner: req.user._id }).sort({ createdAt: -1 });

    return res
        .status(200)
        .json(new ApiResponse(200, items, "User listings fetched successfully"));
});

const toggleItemStatus = asyncHandler(async (req, res) => {
    // find item by req.params.id
    // check if item exists
    // check ownership (item.owner === req.user._id)
    // flip status ("open" <-> "resolved") & save
    // return res
    
    const item = await Item.findById(req.params.id);
    if (!item) {
        throw new ApiError(404, "Item not found");
    }

    if(item.owner.toString() !== req.user._id.toString()){
        throw new ApiError(403, "Unauthorized to update this listing");
    }
    item.status = item.status === "open" ? "resolved" : "open";
    await item.save();

    return res
        .status(200)
        .json(new ApiResponse(200, item, "Item status updated"));
});

const deleteItem = asyncHandler(async (req, res) => {
    // find item by req.params.id
    // check if item exists
    // check ownership (item.owner === req.user._id)
    // delete item from db
    // return res

    const item = await Item.findById(req.params.id);
    if (!item) {
        throw new ApiError(404, "Item not found");
    }
    if (item.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Unauthorized to delete this listing");
    }
    await Item.findByIdAndDelete(req.params.id);
    return res
        .status(200)
        .json(new ApiResponse(200, {}, "Item deleted successfully"));
});

export {
    createItem,
    getAllItems,
    getItemById,
    getMyItems,
    toggleItemStatus,
    deleteItem,
};