const mongoose = require("mongoose");
const User = require("../models/user");
const Order = require("../models/order");
const Inventory = require("../models/inventory");
const Approval = require("../models/approval");
const ActivityLog = require("../models/activityLog");
const Notification = require("../models/notification");
const Integration = require("../models/integration");
const AIConversation = require("../models/aiConversation");

console.log("All models loaded successfully");

console.log(mongoose.modelNames());