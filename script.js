import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

 let purl ="https://cueoaeyjccegarzhxsxf.supabase.co"

 let panonkey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1ZW9hZXlqY2NlZ2Fyemh4c3hmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyOTM4MjgsImV4cCI6MjA4Nzg2OTgyOH0.YRtSPjy7AgTKhg236Rmg_hoKTBQI5LuVyfpvRmndqWg"

 const supabase = createClient(purl,panonkey);

 async function uploadimg() {
    let fileinp = document.getElementById("uploadfile")
    let file = fileinp.files[0];

    if (!file) {
        alert("Choose any file first")
        return
    }

    let filePath = `${Date.now()}_${file.name}`

    const { data, error } = await supabase.storage
        .from('user-files')
        .upload(filePath, file)

    if (error) {
        alert(error.message)
        return
    }

    alert("Your file has been saved")
    console.log(data)
    fileinp.value = ""
}



 
    

 window.uploadimg =uploadimg