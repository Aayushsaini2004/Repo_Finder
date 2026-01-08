      let searchBtn = document.querySelector(".search")
    let usernameinp= document.querySelector(".usernameimp") 
    let card = document.querySelector(".card")
    
    
    function getprofileData(username){
    return fetch(`https://api.github.com/users/${username}`).then((raw)=>{
        if(!raw.ok) throw new Error("User not found.");
        return raw.json();
    })
    }

    function getRepos(username){
        return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then((raw)=>{
            if(!raw.ok) throw new Error("fetching error")
            return   raw.json();
        })

    }
    function decorateprofile(details){
        console.log(details);
        
     let data =  ` <!-- Avatar -->
            <div class="w-32 h-32 rounded-full bg-gray-800 border border-gray-700 flex-shrink-0">
            
            <img src="${details.avatar_url}"></div>

            <!-- User Info -->
            <div class="flex-1 text-center sm:text-left">
            <h2 class="text-2xl font-semibold">${details.login}</h2>
            <p class="text-gray-400 mt-1">@githubuser</p>

            <p class="mt-4 text-gray-300 leading-relaxed">
               ${details.bio}
            </p>

            <!-- Stats -->
            <div class="grid grid-cols-3 gap-4 mt-6">
                <div class="bg-gray-800 rounded-lg p-4 text-center">
                <p class="text-xl font-bold">${details.public_repos}</p>
                <p class="text-gray-400 text-sm">Repositories</p>
                </div>
                <div class="bg-gray-800 rounded-lg p-4 text-center">
                <p class="text-xl font-bold">${details.followers}</p>
                <p class="text-gray-400 text-sm">Followers</p>
                </div>
                <div class="bg-gray-800 rounded-lg p-4 text-center">
                <p class="text-xl font-bold">${details.following}</p>
                <p class="text-gray-400 text-sm">Following</p>
                </div>
            </div>

            <!-- Profile Link -->
            <div class="mt-6">
                <a
                href="${details.html_url}"
                class="inline-block px-5 py-2 rounded-lg border border-gray-700 hover:border-blue-500 hover:text-blue-400 transition"
                >
                View GitHub Profile
                </a>
            </div>
            </div>
    `

    card.innerHTML=data;
    }


    searchBtn.addEventListener("click",function(){
        let username = usernameinp.value.trim();
        if(username.length > 0){
            getprofileData(username).then((data)=>{
                decorateprofile(data);    
            });
        }
        else{
        alert();
        }
    })
    // getprofileData("async").then((data)=>{
    //     console.log(data);
        
    // })