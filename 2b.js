function fetchDataPromise(url) {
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
fetchDataPromise('https://jsonplaceholder.typicode.com/users')
  .then(users => {
    const filteredUsers = users.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone
    }));
    console.log('Filtered users:', filteredUsers);
    return filteredUsers;
  })
  .catch(error => {
    console.error('Error fetching users:', error);
  });

fetchDataPromise('https://jsonplaceholder.typicode.com/todos')
  .then(todos => {
    const filteredTodos = todos.filter(todo => !todo.completed);
    console.log('Todos with completed = false:', filteredTodos);
    return filteredTodos;
  })
  .catch(error => {
    console.error('Error fetching todos:', error);
  });