import {Admin} from '../Models/admin.model.js'

const superAdminData = {
    userName: "shuvra20",
    fullName: "Shuvra Dev",
    email: "shuvra1149131@gmail.com",
    password: "shuvra30",
    role: "superAdmin",
    image: "public/temp/shuvra.jpg",
    documentImage: "public/temp/Student Card.pdf",
    status: "approved"
}

export async function createdSuperAdminIfNotExisted() {
    try {
        const existing = await Admin.findOne({role: "superAdmin"})

        if (existing) {
            return;
        }

        const superAdmin = new Admin(superAdminData)
        await superAdmin.save()
        console.log("superadmin created successfully")

    } catch (error) {
        console.log("error creating superadmin", error)
    }
}

