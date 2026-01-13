const { db } = require('../db.js');
const Utilities = require('./Utilities.js');
const UUID = require('uuid');

const getItemType = async (req, res) => {
  const typeID = req.params.typeID;

  const itemType = await db.itemTypes.findByPk(typeID);
  if (!itemType) {
    res.status(404).json({ error: `Type ID not found: ${typeID}` });
    return null;
  }

  return itemType;
};

exports.getAllItemTypes = async (req, res) => {
  const types = await db.itemTypes.findAll();

  return res.status(200).json(
    types.map(t => ({
      typeID: t.typeID,
      ItemTypeName: t.ItemType,
    }))
  );
};

exports.createItemType = async (req, res) => {
  const name = req.body.ItemTypeName;

  if (!name || typeof name !== 'string') {
    return res.status(400).json({
      error: 'Missing parameters or wrong data type, can be only string',
    });
  }

  const created = await db.itemTypes.create({
    typeID: UUID.v7(),
    ItemType: name,
  });

  return res
    .status(201)
    .location(`${Utilities.getBaseUrl(req)}/item-type/${created.typeID}`)
    .json(created);
};

exports.modifyItemTypeByID = async (req, res) => {
  const itemType = await getItemType(req, res);
  if (!itemType) return;

  const name = req.body.ItemTypeName;

  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'Wrong data parameter, can only be string' });
  }

  itemType.ItemType = name;
  await itemType.save();

  return res
    .status(200)
    .location(`${Utilities.getBaseUrl(req)}/item-type/${itemType.typeID}`)
    .json(itemType);
};

exports.deleteItemTypeByID = async (req, res) => {
  const itemType = await getItemType(req, res);
  if (!itemType) return;

  await itemType.destroy();
  return res.sendStatus(204);
};
