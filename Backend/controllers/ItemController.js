const { db } = require('../db.js');
const Utilities = require('./Utilities.js');
const UUID = require('uuid');

const getItem = async (req, res) => {
    const idNumber = req.params.ItemID;
    console.log(idNumber)

    const item = await db.items.findByPk(idNumber);
    if(!item){
        res.status(404).send({
            error: `Item with this ID was not found ${idNumber}`
        })
        
        return null;
    }

    return item;
}

exports.getAll =
async (req, res) => {
    const items = await db.items.findAll();
    console.log("getAll: "+items )
    res.status(200).send(
        items.map(({ ItemID, Name, ItemType, Condition, Collection, Description, Rarity, ReleaseYear }) => ([
        ItemID,
        Name,
        ItemType,
        Condition,
        Collection,
        Description,
        Rarity,
        ReleaseYear,
        ]))
    );
}

exports.getByID =
async (req, res) => {
    const item = await getItem(req, res);
    if(!item)
        {return res.status(404).send({error: "Item not found"})};
    return res.status(200).send(item);
}

exports.create =
async (req, res) => {
    if (
        !req.body.Collection ||
        !req.body.ItemType ||
        !req.body.Condition ||
        !req.body.Description ||
        !req.body.Name ||
        !req.body.Rarity ||
        !req.body.ReleaseYear
    ){
        return res.status(400).send({ error: "cannot change info, because some parameter missing."})
    }

    const newItem = {
        ItemID: UUID.v7(),
        Collection: req.body.Collection,
        ItemType: req.body.ItemType,
        Condition: req.body.Condition,
        Description: req.body.Description,
        Name: req.body.Name,
        Rarity: req.body.Rarity,
        ReleaseYear: req.body.ReleaseYear,
    }

    const createdItem = await db.items.create(newItem);
    return res
        .location(`${Utilities.getBaseUrl(req)}/item/${createdItem.ItemID}`).sendStatus(201);
}

exports.deleteByID = async (req, res) => {
    const itemToBeDeleted = await getItem(req, res);

    if(!itemToBeDeleted){
        return;
    }

    await itemToBeDeleted.destroy();

    res.status(204).send({error: "Item deleted"});
}

exports.modifyByID = async (req, res) => {
    const itemToBeChanged = await getItem(req, res);

    if(!itemToBeChanged){
        return;
    }

    if (
        !req.body.Collection ||
        !req.body.ItemType ||
        !req.body.Condition ||
        !req.body.Description ||
        !req.body.Name ||
        !req.body.Rarity ||
        !req.body.ReleaseYear
    ){
        return res.status(400).send({
            error: "cannot change info, because some parameter missing."
        })
    }
    itemToBeChanged.Collection = req.body.Collection;
    itemToBeChanged.ItemType = req.body.ItemType;
    itemToBeChanged.Condition = req.body.Condition;
    itemToBeChanged.Description = req.body.Description;
    itemToBeChanged.Name = req.body.Name;
    itemToBeChanged.Rarity = req.body.Rarity;
    itemToBeChanged.ReleaseYear = req.body.ReleaseYear;

    await itemToBeChanged.save();

    return res
        .location(`${Utilities.getBaseUrl(req)}/item/${itemToBeChanged.ItemID}`).sendStatus(201)
        .send(itemToBeChanged);
}