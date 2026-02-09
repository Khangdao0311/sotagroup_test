const feedbackModel = require("../models/feedback");

module.exports = { getQuery };

async function getQuery(query) {
  try {
    const { search, orderby, page = 1, limit = "" } = query;

    let matchCondition = {};

    if (search) {
      matchCondition.name = {
        $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i",
      };
    }

    let sortCondition = {};

    if (orderby) {
      const [sort, so] = orderby.split("-");
      sortCondition[sort == "id" ? "_id" : sort] = so
        ? so == "desc"
          ? -1
          : 1
        : -1;
    } else {
      sortCondition._id = -1;
    }

    const pipeline = [{ $match: matchCondition }, { $sort: sortCondition }];

    if (+limit && !isNaN(+limit)) {
      const skip = (page - 1) * limit;
      pipeline.push({ $skip: skip });
      pipeline.push({ $limit: +limit });
    }

    const pipelineTotal = [{ $match: matchCondition }];

    const feedbacks = await feedbackModel.aggregate(pipeline);
    const feedbacksTotal = await feedbackModel.aggregate(pipelineTotal);

    const data = feedbacks.map((feedback) => ({
      id: feedback._id,
      name: feedback.name,
      image: `http://localhost:8000/images/${feedback.image}`,
      description: feedback.description,
    }));

    return {
      status: 200,
      message: "Success",
      data: data,
      total: feedbacksTotal.length,
    };
  } catch (error) {
    console.log(error);
    throw error;
  }
}
