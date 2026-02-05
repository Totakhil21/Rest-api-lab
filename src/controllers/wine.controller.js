import * as service from "../services/wine.service.js";


export const getAllWines = (req, res) => {
  const wines = service.getAll();

  return res.status(200).json({
    message: "All wines",
    data: wines
  });
};

// GET 
export const getWineById = (req, res) => {
  const id = Number(req.params.id);
  const wine = service.getById(id);

  if (wine) {
    return res.status(200).json({
      message: "Wine found",
      data: wine
    });
  }

  return res.status(404).json({
    message: "Wine not found",
    data: null
  });
};

// POST
export const createWine = (req, res) => {
  const { name, year } = req.body;

  if (!name || year === undefined) {
    return res.status(400).json({
      message: "Missing required fields: name and year",
      data: null
    });
  }

  const newWine = service.create({ name, year });

  return res.status(201).json({
    message: "Wine created",
    data: newWine
  });
};

// PUT 
export const updateWine = (req, res) => {
  const id = Number(req.params.id);
  const { name, year } = req.body;

  if (!name || year === undefined) {
    return res.status(400).json({
      message: "Missing required fields: name and year",
      data: null
    });
  }

  const updatedWine = service.update(id, { name, year });

  if (updatedWine) {
    return res.status(200).json({
      message: "Wine updated",
      data: updatedWine
    });
  }

  return res.status(404).json({
    message: "Wine not found",
    data: null
  });
};

// DELETE 
export const deleteWine = (req, res) => {
  const id = Number(req.params.id);
  const deletedWine = service.remove(id);

  if (deletedWine) {
    return res.status(200).json({
      message: "Wine deleted Scuccessfully",
      data: deletedWine
    });
  }

  return res.status(404).json({
    message: "Wine not found",
    data: null
  });
};
