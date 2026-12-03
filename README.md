# Folder Borswer
It is simply shows the content inside the local directory you choose (My Future goal is to make this as useful file explorer where we can do stuff like copy, paste, etc)

## How to use it 
1. open website or host it my urself by cloning and running that index.html as server (remember opeling file:// directly by clicking index.html will not work here)
2. Click on Pick folder and choose folder u want to see content inside it - do not use folder which has system files otherwise it willl show error
3. Browse throgh content and u will see curreny path on top
4. You can click on left arraw to go back and u can also click on particular folder in that location to jump to it.

## how does it work
1. Well it uses moder file access api key provided now by latest chrome and edge browser
2. detects ever path inside root folder selected
3. Display every content in grid 
4. When double clicked on folder it does same for this folder.
5. Clicking on files does nothing as there is no preview functionality I added 

## How to edit this project
1. This project uses no tools like react, etc - It is just in vanilla html, css, js.
2. in state.js I've initialized all the variables
3. in dom - u can see every document.getelementbyID thingy for some variables 
4. in utils there is just on util which is required rn wich is escape those uniquie character (which helps in directory name to igone those characters)
5. fs.js has some functions whcih are required uses fileaccess api

## Screenshots
![alt text](image.png)

![alt text](image-1.png)
