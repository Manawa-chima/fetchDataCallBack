function fetchDataWithCallback(callback) {
    setTimeout(function () {
      let error = false;
  
      try {
        if (error) {
          throw new Error("Fetch failed");
        } else {
          callback(null, "Data fetched");
        }
      } catch (err) {
        callback(err, null);
      }
    }, 2000);
  }
  
  // Callback function to handle the result
  function handleData(error, data) {
    if (error) {
      console.error("Error: " + error.message);
    } else {
      console.log(data);
    }
  }
  
  // Call the function with the callback
  fetchDataWithCallback(handleData);
  