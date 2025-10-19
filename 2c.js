function fetchDataAsync(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      let data = '';
      
      response.on('data', (chunk) => {
        data += chunk;
      });
      
      response.on('end', () => {
        resolve(JSON.parse(data));
      });
      
    }).on('error', (error) => {
      reject(error);
    });
  });
}

async function performAllOperations() {
  try {
    const posts = await fetchDataAsync('https://jsonplaceholder.typicode.com/posts');
    const sortedPosts = posts.sort((a, b) => b.title.length - a.title.length);
    console.log('Posts sorted by title length (descending):', sortedPosts);
    
    const comments = await fetchDataAsync('https://jsonplaceholder.typicode.com/comments');
    const sortedComments = comments.sort((a, b) => a.name.localeCompare(b.name));
    console.log('Comments sorted by author name:', sortedComments);
    
    const users = await fetchDataAsync('https://jsonplaceholder.typicode.com/users');
    const filteredUsers = users.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone
    }));
    console.log('Filtered users:', filteredUsers);
    
    const todos = await fetchDataAsync('https://jsonplaceholder.typicode.com/todos');
    const filteredTodos = todos.filter(todo => !todo.completed);
    console.log('Todos with completed = false:', filteredTodos);
    
  } catch (error) {
    console.error('Error in async operations:', error);
  }
}

performAllOperations();