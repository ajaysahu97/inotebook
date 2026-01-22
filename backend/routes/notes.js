const express = require('express');
const router = express.Router();
const fetchuser = require('../middllware/fetchuser')
const Notes = require('../models/Notes');
const { body, validationResult } = require('express-validator');



// Route 1 : Get all the notes (Fetch all notes) of logged in user Get = api/notes/fetchallnotes : login require 

   
        router.get('/fetchallnotes',fetchuser , async (req,res)=>{
            try {
            const notes =  await Notes.find({user:req.user.id})
            res.send(notes);
        } 
            catch (error) {
                console.log("error",error.message);
                res.status(500).send("Internal server error");
            }
        })
   



// Route 2 : Add notes POST = api/notes/addnotes : login require

    router.post(
        "/addnotes",
        fetchuser,
        [
          body("title", "Enter title more then 3 character").isLength({
            min: 3,
          }),
          body(
            "description",
            "Enter description atleast more then 5 character"
          ).isLength({ min: 5 }),
        ],
        async (req, res) => {
            try {
                const {title,description,tag} = req.body
           //if there are error , return bed requests and errors
           const errors = validationResult(req);
           if (!errors.isEmpty()) {
             return res.status(400).json({ errors: errors.array() });
           }
        //    createing new note 
           const note = new Notes({
            title,description,tag,user:req.user.id
           })
        //    save note
           const saveNote = await note.save()
           res.send(saveNote);
       
        } catch (error) {
            console.log("error",error.message);
            res.status(500).send("Internal server error");
        }
        });

        //Route 2 : update notes PUT = api/notes/updatenote : login require
        router.put('/updatenote/:id',fetchuser, async (req,res)=>{
            try {
                const {title,description,tag} = req.body
                //create new note object 
                const newNote = {};
                if(title){newNote.title = title};
                if(description){newNote.description = description};
                if(tag){newNote.tag = tag};
                //find the note to be updated and update it 
                let note  = await Notes.findById(req.params.id);
                if(!note){return res.status(404).send("Not Found")}
                if(note.user.toString()!==req.user.id){
                    return res.status(401).send(" access not allowed")
                }
                note = await Notes.findByIdAndUpdate(req.params.id, {$set:newNote},{new:true});
                res.send({note});

            } catch (error) {
                console.log("error",error.message);
            res.status(500).send("Internal server error");
            }
        })

        //Route 3 : delete notes Delete = api/notes/deletenote : login require
        router.delete('/deletenote/:id',fetchuser, async (req,res)=>{
            try {                
                //find the note to be delete and delete it 
                let note  = await Notes.findById(req.params.id);
                if(!note){return res.status(404).send("Not Found")}
                // allow deletion  only if user owns this note 
                if(note.user.toString()!==req.user.id){
                    return res.status(401).send(" access not allowed")
                }
                note = await Notes.findByIdAndDelete(req.params.id);
                res.json({"Success":"Note has been deleted", note :note});

            } catch (error) {
                console.log("error",error.message);
            res.status(500).send("Internal server error");
            }
        })

module.exports = router