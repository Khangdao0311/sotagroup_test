const projectModel = require("../models/project");

module.exports = { getQuery };

async function getQuery(query) {
  try {
    const {
      search,
      projectType,
      buildingType,
      orderby,
      page = 1,
      limit = "",
    } = query;

    let matchCondition = {};

    if (search) {
      matchCondition.name = {
        $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i",
      };
    }

    if (projectType) {
      if (!["design", "construction"].includes(projectType))
        throw new Error("ProjectType Error");
      matchCondition.projectType = projectType;
    }

    if (buildingType) {
      if (!["villa", "apartment", "townhouse"].includes(buildingType))
        throw new Error("BuildingType Error");
      matchCondition.buildingType = buildingType;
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

    const projects = await projectModel.aggregate(pipeline);
    const projectsTotal = await projectModel.aggregate(pipelineTotal);

    const data = projects.map((project) => ({
      id: project._id,
      image: `http://localhost:8000/images/${project.image}`,
      name: project.name,
      description: project.description,
      projectType: project.projectType,
      buildingType: project.buildingType,
    }));

    return {
      status: 200,
      message: "Success",
      data: data,
      total: projectsTotal.length,
    };
  } catch (error) {
    console.log(error);
    throw error;
  }
}
