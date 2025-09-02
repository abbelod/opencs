var relearn_searchindex = [
  {
    "breadcrumb": "My New Hugo Site",
    "content": "This is a new chapter.",
    "description": "This is a new chapter.",
    "tags": [],
    "title": "Log",
    "uri": "/log/index.html"
  },
  {
    "breadcrumb": "My New Hugo Site \u003e Log",
    "content": "Gradient Descent Gradient Descent is one of the core optimization algorithms used to train models. It is how machines “learn”.\nA machine learning model like a neural network has weights and biases and these weights and biases define what the output will be for a given input.\nInitially, we give a model random values for weights and biases and then start the learning process. Model takes first input from the labeled dataset, computes the output (using randomly initialized weights and biases) and then checks how close or far the output was from the actual result. This computation of how close or far the result is from the actual answer is computed using the cost function / loss function (a formula) and the computed values is called the cost. The model then adjusts its weights and biases according to the cost so that next time it will give a better answer.\nThe question is, how do models know what changes to make to the weights and biases so that it will improve its answer? The answer lies in calculus.\nWe need a way to know how much the model’s output changes if we change the value of a weight. Do we increase or decrease the weight to give us a lower error?\nPartial derivative of a weight w.r.t error function (gradient) will give this answer and this is computed using a process known as Back Propagation\nOnce we have the Gradient, we need to update our weight such that it decreases if gradient is positive and increases if gradient is negative.\nThe formula for computing updated weight is\n$w \\leftarrow w - \\eta \\cdot \\frac{\\partial E}{\\partial w}$.\n$\\eta $ (eta) is the learning rate or step size. 0.001, 0.1 are some of the common values of learning rate.\nIf learning rate is large, we will take larger steps towards the minima and if it is small we take small steps.\nSources 3Blue1Brown- Gradient descent, how neural networks learn | Deep Learning Chapter 2",
    "description": "Gradient Descent Gradient Descent is one of the core optimization algorithms used to train models. It is how machines “learn”.\nA machine learning model like a neural network has weights and biases and these weights and biases define what the output will be for a given input.\nInitially, we give a model random values for weights and biases and then start the learning process. Model takes first input from the labeled dataset, computes the output (using randomly initialized weights and biases) and then checks how close or far the output was from the actual result. This computation of how close or far the result is from the actual answer is computed using the cost function / loss function (a formula) and the computed values is called the cost. The model then adjusts its weights and biases according to the cost so that next time it will give a better answer.",
    "tags": [],
    "title": "Gradient Descent",
    "uri": "/log/artificial-intelligence/gradient-descent/index.html"
  },
  {
    "breadcrumb": "My New Hugo Site \u003e Log",
    "content": "3rd Day",
    "description": "3rd Day",
    "tags": [],
    "title": "Third Day",
    "uri": "/log/third-day/index.html"
  },
  {
    "breadcrumb": "My New Hugo Site \u003e Log",
    "content": "This is 1st Day",
    "description": "This is 1st Day",
    "tags": [],
    "title": "First Day",
    "uri": "/log/first-day/index.html"
  },
  {
    "breadcrumb": "My New Hugo Site \u003e Log",
    "content": "2nd Day",
    "description": "2nd Day",
    "tags": [],
    "title": "Second Day",
    "uri": "/log/second-day/index.html"
  },
  {
    "breadcrumb": "My New Hugo Site",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Categories",
    "uri": "/categories/index.html"
  },
  {
    "breadcrumb": "My New Hugo Site",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Tags",
    "uri": "/tags/index.html"
  }
]
