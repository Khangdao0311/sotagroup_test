const interiorModel = require("../models/interior");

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

    const interiors = await interiorModel.aggregate(pipeline);
    const interiorsTotal = await interiorModel.aggregate(pipelineTotal);

    const data = interiors.map((interior) => ({
      id: interior._id,
      name: interior.name,
      image: `http://localhost:8000/images/${interior.image}`,
      originalPrice: interior.originalPrice,
      projectType: interior.projectType,
      discountValue: interior.discountValue,
      is_contact: interior.is_contact,
    }));

    return {
      status: 200,
      message: "Success",
      data: data,
      total: interiorsTotal.length,
    };
  } catch (error) {
    console.log(error);
    throw error;
  }
}
