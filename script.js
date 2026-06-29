const fetchUser = (userId) => {
  return new Promise((resolve, reject) => {
    console.log(`[Server]: Запрашиваю пользователя ${userId}...`);
    setTimeout(() => {
      if (userId === 1) {
        resolve({ id: 1, name: 'Alex', age: 25 });
      } else if (userId === 2) {
        resolve({ id: 2, name: 'Elena', age: 30 });
      } else {
        reject(new Error('User not found'));
      }
    }, 1000);
  });
};

const fetchPosts = (userId) => {
  return new Promise((resolve, reject) => {
    console.log(`[Server]: Запрашиваю посты юзера ${userId}...`);
    setTimeout(() => {
      if (userId === 1) {
        resolve([{ id: 101, title: 'My first post' }, { id: 102, title: 'JS is cool' }]);
      } else if (userId === 2) {
        resolve([{ id: 201, title: 'Hello world' }]);
      } else {
        reject(new Error('Failed to load posts'));
      }
    }, 800);
  });
};

const fetchComments = (postId) => {
  return new Promise((resolve, reject) => {
    console.log(`[Server]: Запрашиваю комментарии к посту ${postId}...`);
    setTimeout(() => {
      if (postId === 101) {
        resolve(['Nice post!', 'Thanks', 'Agree']);
      } else if (postId === 102) {
        resolve(['Awesome!', 'Keep going']);
      } else if (postId === 201) {
        reject(new Error('Comments are blocked for this post'));
      } else {
        resolve([]); 
      }
    }, 500);
  });
};

async function safeLoadComments(userId){
    const user = await fetchUser(userId)

    const posts = await fetchPosts(userId)

    const commentsPromises = posts.map(post => 
       fetchComments(post.id)
    )

    const settledResults = await Promise.allSettled(commentsPromises)

    const successfulComments = []

    const failedPostIds = []

    for(let i = 0;i = settledResults.length;i++){
      const result = settledResults[i]
      const currentPost = posts[i]

      if(result.status === "fullfilled"){
        const commentsArrays = result.value
        successfulComments.push(...commentsArrays)
      }else{
        failedPostIds.push(currentPost.id)
      }
    }
    return {
      successful: successfulComments,
      failed: failedPostIds
    }
}

safeLoadComments(1)
  .then(result => console.log('Результат для user 1:', result))
  .catch(err => console.error('Ошибка для user 1:', err.message));


safeLoadComments(2)
  .then(result => console.log('Результат для user 2:', result))
  .catch(err => console.error('Ошибка для user 2:', err.message));


safeLoadComments(3)
  .then(result => console.log('Результат для user 3:', result))
  .catch(err => console.error('Ошибка для user 3:', err.message));








/**function loadAllComments(userId){
    return fetchPosts(userId).then(posts => {
        const commentsPromise = posts.map(post => 
            fetchComments(post.id)
        )
        return Promise.all(commentsPromise)
    }).then(commentsArrays => commentsArrays.flat())
        .catch(error => {return null})
}
loadAllComments(1).then(console.log)**/





/**async function loadAllComments(userId){

    const posts = await fetchPosts(userId)

    const comments = posts.map(post => fetchComments(post.id))

    try{
        const commentsArrays = await Promise.all(comments)
    
        const allComments = commentsArrays.flat()
        
        return allComments
    }catch(error){
        return null 
    }

    
    

}
loadAllComments(1).then(console.log)**/



/**async function getFullUserData(userId){
    try { 
        const user = await fetchUser(userId)
        const posts = await fetchPosts(userId)
        return {user,posts}
    }catch(error){
        return `Error:${error.message}`
    }
}
getFullUserData().then(console.log)**/


/**function getFullUserData(userId){
    return fetchUser(userId).then(user =>{
        return fetchPosts(userId).then(posts =>({
            user,posts
        }))
    })
    .catch(error => {
        return `Error: ${error.message}`})
}
getFullUserData(1).then(console.log)**/