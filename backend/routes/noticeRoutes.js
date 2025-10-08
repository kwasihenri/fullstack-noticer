const express = require('express')
const fs = require('fs');
const { title } = require('process');
const FILE_PATH = "./backend/models/notices.json"

const noticesRouter = express.Router();

noticesRouter.get("/", async (request, response) => {
    try {
        const fileContent = await JSON.parse(fs.readFileSync(FILE_PATH));
        response.status(200).json({ success: true, data: fileContent });
    } catch (error) {
        response.status(404).json({ success: false, error: error });
    }
});

noticesRouter.get("/forclass/:class", async (request, response) => {
    try {
        const fileContent = await JSON.parse(fs.readFileSync(FILE_PATH));
        if (fileContent.length == 0) {
            response.json({ success: false, error: "no notices found" });
        } else {
            const notices = fileContent.filter((notice) => notice.class == request.params.class) || [];
            if (notices) {
                // console.log(request.params.class);
                setTimeout(()=>response.status(200).json({ success: true, data: notices }), 4000);
            } else {
                response.status(404).json({ success: false, error: "could not get any notices" });
            }
        }

    } catch (error) {
        response.status(404).json({ success: false, error: "error reading notices" });
    }
})
noticesRouter.get("/:id", async (request, response) => {
    try {
        const fileContent = await JSON.parse(fs.readFileSync(FILE_PATH));
        if (fileContent.length == 0) {
            response.json({ success: false, error: "no notices found" });
        } else {
            const notice = fileContent.find((note) => note.id == request.params.id);
            if (notice) {
                response.status(200).json({ success: true, data: notice })
            } else {
                response.status(404).json({ success: false, error: "notice doesn't exist" });
            }
        }

    } catch (error) {
        response.status(404).json({ success: false, error: "error reading notices" });
    }
})

noticesRouter.post("/", async (request, response) => {
    try {
        const notices = await JSON.parse(fs.readFileSync(FILE_PATH));
        const title = request.body.title || "";
        const targetClass = request.body.class || "";
        const sender = request.body.sender || "";
        const course = request.body.course || "";
        const content = request.body.content || "";
        if (targetClass == "") {
            response.json({ success: false, error: "Class is required" })
            return
        }
        if (course == "") {
            response.json({ success: false, error: "Course is required" })
            return
        }
        if (title == "") {
            response.json({ success: false, error: "Title is required" })
            return
        }
        if (sender == "") {
            response.json({ success: false, error: "Sender is required" })
            return
        }
        if (content == "") {
            response.json({ success: false, error: "Content is required" })
            return
        }
        const newNotice = { id: Date.now(), ...request.body };
        // console.log(typeof(notices));
        notices.unshift(newNotice);
        fs.writeFileSync(FILE_PATH, JSON.stringify(notices, null, 2));
        response.json({ success: true, data: newNotice });
    } catch (error) {
        response.json({ error: "an error occured while trying to save notice" })
    }
});
noticesRouter.delete("/:id", async (request, response) => {
    try {
        const notices = await JSON.parse(fs.readFileSync(FILE_PATH));

        const notice = notices.find((note) => note.id == request.params.id);
        if (notice) {
            const updatedNotices = notices.filter((note)=> note.id != notice.id);
            try {
                fs.writeFileSync(FILE_PATH, JSON.stringify(updatedNotices, null, 2));
                response.json({ success: true, data: notice })
            } catch (error) {
                response.json({ success: false, error: "could not delete from notices" })
            }

        } else {
            response.status(404).json({ success: false, error: "notice doesn't exist" });
        }
    } catch (error) {

    }
})
noticesRouter.patch("/:id", async (request, response) => {
    try {
        const notices = await JSON.parse(fs.readFileSync(FILE_PATH));
        var found;
        // console.log(notices);
        if (request.body.title && request.body.title == "") {
            response.json({ success: false, error: "Title is required" })
            return
        }
        if (request.body.content && request.body.content == "") {
            response.json({ success: false, error: "Content is required" })
            return
        }
        const updatedNotices = notices.map((note)=>{
            if(note.id == request.params.id){
                note = {
                    ...note,
                    content: request.body.content || note.content,
                    title: request.body.title || note.title,
                }
                found = note;
            }
            return note;
        })
        if(found){
            try {
                fs.writeFileSync(FILE_PATH, JSON.stringify(updatedNotices, null, 2));
                response.json({ success: true, data: found })
            } catch (error) {
                response.json({ success: false, error: "could not update from notice" })
            }

        } else {
            response.status(404).json({ success: false, error: "notice doesn't exist" });
        }
        response.json({success: true});
    } catch (error) {

    }
})


module.exports = noticesRouter;