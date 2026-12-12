const lessonCopy = [
  [
    {
      "goal": "Keep measurements in a fixed order and calculate how far apart two system readings are.",
      "sections": [
        {
          "heading": "An ordered list of features",
          "paragraphs": [
            "A feature is a measurement you keep for each observation. A vector stores the measurements in order. If you record load, delay, and error rate, delay always occupies the second position. Each position is a coordinate."
          ]
        },
        {
          "heading": "Distance combines coordinate differences",
          "paragraphs": [
            "Subtract corresponding coordinates, square each difference, and add the squares. Take the square root to get Euclidean distance. Compare features on a common scale first. Delay in milliseconds has 1,000 times its numerical value in seconds, so its squared difference contributes a million times as much. One way to make scales comparable is standardization. Subtract each feature’s mean in the training data, then divide by its standard deviation, a measure of spread. A constant feature has zero spread, so handle it separately."
          ]
        },
        {
          "heading": "Choose features that match the question",
          "paragraphs": [
            "A service goes from 90 successes and 10 failures to 180 successes and 20 failures. The count vector changes, while the failure proportion remains 10%. Volume matters for capacity planning. That proportion matters when judging reliability. At zero requests the failure proportion is undefined, so store it as missing or explicitly mark the idle period."
          ]
        }
      ],
      "example": {
        "setup": "System A has vector (0, 0, 0), and B has (3, 4, 0). Their features are already on comparable scales.",
        "steps": [
          "Subtract A from B to get differences of 3, 4, and 0.",
          "Square and add them to get 9 + 16 + 0 = 25. Take the square root to get 5."
        ],
        "result": "The systems are 5 units apart on this measurement scale. The identical third coordinate adds zero to the distance."
      },
      "lab": {
        "trace": "Paste the code into a plain-text editor and save it as atlas_w1_lab1.py. Open a terminal in the folder where you saved it. Run python3 --version and check the version. Python 3.11 or 3.12 is recommended. Run python3 atlas_w1_lab1.py. On Windows you can use py -3 --version and py -3 atlas_w1_lab1.py. Read the line [5.0, 13.0, 12.0] in the terminal. It lists the distances for pairs A–B, A–C, and B–C. The assert line checks that order and checks that A has distance zero from itself. If either check fails, Python raises an AssertionError and stops before printing the list. In the function, zip pairs matching coordinates and hypot computes the length of their differences.",
        "debug": "If the terminal cannot find the file, check the current folder and make sure the filename ends in .py. If zip reports unequal lengths, compare the number of coordinates in each row.",
        "challenge": "Change the second coordinate of B and C from 4 to 40 to simulate a change in delay units. Predict which of the three distances stays at 12, then update the expected list on the assert line or temporarily print lengths before it to compare your prediction.",
        "extension": "Divide the converted coordinate by 10 before comparing the vectors, and check that the original distances return."
      },
      "takeaway": "A vector gives each feature a consistent position. Distance is only interpretable when the feature order and scales make sense.",
      "check": "Explain why scaling the delay coordinate changes the A–B distance but leaves the B–C distance unchanged."
    },
    {
      "goal": "Use a matrix to turn one set of measurements into several weighted scores.",
      "sections": [
        {
          "heading": "Rows describe calculations",
          "paragraphs": [
            "A matrix is a rectangular array of numbers. In a matrix that transforms measurements, each row holds the weights for one output, and each column corresponds to one input position. A weight of zero ignores that input."
          ]
        },
        {
          "heading": "Multiply, then add",
          "paragraphs": [
            "Pair each row weight with the corresponding input, multiply each pair, and add the products. This calculation is called a dot product. Repeat it for every row. A matrix with two rows and three columns turns three input values into two outputs. With no extra constant, this is a linear transformation, so doubling the input doubles the output. A bias is a constant added to a result, allowing even a zero input to yield a nonzero output."
          ]
        },
        {
          "heading": "When a matrix loses information",
          "paragraphs": [
            "Rows (1,2) and (2,4) turn both (2,0) and (0,1) into (2,4). The second row always doubles the first, so there is only one independent row. The number of independent rows is called rank. The difference (2,−1) maps to zero. All input differences invisible in the output form the matrix’s null space."
          ]
        }
      ],
      "example": {
        "setup": "Transform input (2, 3, 1) using rows (1, 0, 2) and (−1, 2, 1).",
        "steps": [
          "The first row gives 1 × 2 + 0 × 3 + 2 × 1 = 4.",
          "The second row gives −1 × 2 + 2 × 3 + 1 × 1 = 5."
        ],
        "result": "The output is (4, 5). The middle input affects only the second result."
      },
      "lab": {
        "trace": "The outer brackets contain the list of rows. In apply, zip pairs weights and inputs, and sum adds the products. The three assertions check an ordinary input, a doubled input, and an input with only the middle coordinate set to 1.",
        "debug": "If zip raises an error, count the entries in each row and in x. Every input must provide one value for each column.",
        "challenge": "Leave the assertions intact and add print(apply([1,0,0])). Which matrix column should it reveal?",
        "extension": "Test [0,0,1] to find the third column. Then explain why the existing [0,1,0] assertion retrieves the second column."
      },
      "takeaway": "Each matrix row supplies a recipe for one output from the same ordered inputs.",
      "check": "Predict both outputs for (2, 0, 0) without doing any calculation with the last two columns."
    },
    {
      "goal": "Compare the direction of two vectors when their lengths differ, as in comparing a query and a description.",
      "sections": [
        {
          "heading": "The dot product measures alignment and size",
          "paragraphs": [
            "Multiply matching coordinates and add the products. The resulting dot product grows when an aligned vector is scaled up. To compare the directions alone, divide it by the two vector lengths multiplied together."
          ]
        },
        {
          "heading": "Read the cosine score",
          "paragraphs": [
            "The score is 1 for the same direction, 0 for perpendicular directions, and −1 for opposite directions. A zero vector has no direction, so the formula cannot give a score for it."
          ]
        },
        {
          "heading": "Compare preferences after centering",
          "paragraphs": [
            "Ratings (5,4,3) and (3,2,1) both become (1,0,−1) after subtracting their own average. Cosine similarity is now 1 because the relative preferences match. This centered cosine is Pearson correlation for shared ratings when both centered vectors have nonzero length. With just two shared ratings, perfect alignment can occur by chance."
          ]
        }
      ],
      "example": {
        "setup": "Use query (1, 2) and description (2, 4).",
        "steps": [
          "Multiply matching entries and add to get 1 × 2 + 2 × 4 = 10.",
          "Find the lengths √5 and √20. Multiply them to get 10, then divide the dot product by 10."
        ],
        "result": "The similarity is 1. The description is twice as long as the query and points the same way."
      },
      "lab": {
        "trace": "The cosine function uses hypot for length and sum for the dot product. An asterisk before a list passes its items to hypot separately. The assertions check same, perpendicular, and opposite directions within a numerical tolerance.",
        "debug": "If you see zero direction, inspect each input vector. A vector with only zeros gives a denominator of zero.",
        "challenge": "After the assertions, print cosine([1,2],[6,12]). Predict the result before running.",
        "extension": "Change that second vector to [6,-3] and use the two products to explain why the score is zero."
      },
      "takeaway": "Cosine similarity divides the dot product by both lengths so positive scaling preserves the score.",
      "check": "What happens to the score if you multiply just one of the two nonzero vectors by −1?"
    },
    {
      "goal": "Read a gradient as one local slope per input and use it to estimate a small change in loss.",
      "sections": [
        {
          "heading": "One slope at a time",
          "paragraphs": [
            "A loss measures how far a model is from its goal. A partial derivative measures how quickly the loss changes when just one input changes. The gradient stores these partial derivatives in input order. When it is nonzero, it points in the direction where the loss rises fastest for a small step of a given length."
          ]
        },
        {
          "heading": "Measure a slope with a small move",
          "paragraphs": [
            "Evaluate the loss slightly above and below your current input. Divide the change in loss by the distance between the two inputs. This is a centered finite difference. The smaller the move, the more local the estimate, although tiny steps can expose rounding error."
          ]
        },
        {
          "heading": "Check slopes along a direction",
          "paragraphs": [
            "For f(x,y) = x × y at (2,3), the gradient is (3,2). Moving along the unit vector (0.6,0.8) gives a slope estimate of 3 × 0.6 + 2 × 0.8 = 3.4. Check it by moving slightly in both coordinates at once. If the loss includes random variation, use the same random choices at both test points."
          ]
        }
      ],
      "example": {
        "setup": "Estimate the gradient of f(x,y) = x² + 3y² at (2,1) with a probe step h = 0.01. The original loss at that point is 7.",
        "steps": [
          "Hold y at 1. Evaluate f at x = 2.01 and x = 1.99 to get 7.0401 and 6.9601. Their difference is 0.08. Divide by 2h = 0.02 to get a slope of 4 for x.",
          "Hold x at 2. Evaluate f at y = 1.01 and y = 0.99 to get 7.0603 and 6.9403. Divide the difference, 0.12, by 0.02 to get a slope of 6 for y. The gradient is (4,6).",
          "Use the slope of 6 to estimate the change when y decreases by 0.01. Add 6 × (−0.01) to the starting loss of 7 to get 6.94."
        ],
        "result": "The estimate is 6.94 and the exact result is 6.9403. The 0.0003 difference comes from curvature over the step."
      },
      "lab": {
        "trace": "The script repeats these centered differences with h = 0.00001. It checks both approximated slopes using isclose and checks the new loss after reducing y.",
        "debug": "A denominator of h doubles each estimated slope because the two test points are 2 × h apart.",
        "challenge": "After the assertions, print f(x,y+.01). Predict whether it is above or below 7 and estimate the size of the change.",
        "extension": "Compare f(x,y+.01) with f(x+.01,y) to see which input changes the loss more for the same small step."
      },
      "takeaway": "The gradient gives slopes at the current point. Those slopes predict nearby changes more closely than large ones.",
      "check": "Which move should lower the loss more at (2,1), decreasing x by 0.01 or decreasing y by 0.01?"
    },
    {
      "goal": "Choose a learning rate and recognize from the loss history when a gradient descent update is too large.",
      "sections": [
        {
          "heading": "Move against the slope",
          "paragraphs": [
            "A parameter is a number the model can adjust. Gradient descent subtracts the gradient times a learning rate from the current parameter. A positive slope pushes the parameter down, and a negative slope pushes it up."
          ]
        },
        {
          "heading": "Measure loss after each update",
          "paragraphs": [
            "With a small learning rate you may need more updates. A larger one may cross the minimum and still reduce loss, or cross far enough to increase it. The loss history lets you see the effect even when you cannot draw the loss curve."
          ]
        },
        {
          "heading": "One learning rate can behave differently across coordinates",
          "paragraphs": [
            "For loss x² + 100y², the gradient is (2x,200y). At rate 0.1, each update multiplies x by 0.8 and y by −19. One error shrinks while the other grows and changes sign. Rescaling to the coordinate v = 10y rewrites the loss as x² + v², with the same curvature in each coordinate."
          ]
        }
      ],
      "example": {
        "setup": "Start at x = 0 with loss (x − 3)² and slope 2 × (x − 3).",
        "steps": [
          "At x = 0 the slope is −6. With learning rate 0.1 the update is 0 − 0.1 × (−6) = 0.6, which gives loss 5.76.",
          "With learning rate 1.1 the first update gives x = 6.6 and loss 12.96."
        ],
        "result": "The first rate brings x closer to the minimum at 3. The second moves past 3 and farther away than where it started."
      },
      "lab": {
        "trace": "In trace, x -= amount means subtract the amount from x and store the result. Each run saves the starting loss and six updates. The assertions check one-step convergence at 0.5 and compare the final losses for the other three rates.",
        "debug": "If the history starts after the first update, check that losses starts with 9 and that append runs after updating x.",
        "challenge": "Add 1.0 to the list of rates printed at the end. Predict whether the losses fall, grow, or repeat.",
        "extension": "Print x inside trace for the 1.0 run to see how x can alternate while the loss stays the same."
      },
      "takeaway": "Learning rate controls step size. The distance to the minimum after a step determines whether this squared loss falls.",
      "check": "If x alternates between 0 and 6, why does the loss stay at 9?"
    },
    {
      "goal": "Rank three vectors against a query, then fit a multiplier that turns their cosine scores into predicted ratings.",
      "sections": [
        {
          "heading": "Use direction to make a feature",
          "paragraphs": [
            "The lab starts with three two-coordinate rows and a query. From the cosine lesson, compare each row with the query by dividing their dot product by both lengths. This produces one score per row."
          ]
        },
        {
          "heading": "Fit the gain from examples",
          "paragraphs": [
            "The gain g is a multiplier. Each prediction is g times its score. The loss is the mean squared prediction error, the average of the squared differences between predictions and expected ratings. Gradient descent updates g so this loss falls."
          ]
        }
      ],
      "example": {
        "setup": "The query is (1,0), the scores are (1,0.6,0), and the target ratings are (0.8,0.48,0).",
        "steps": [
          "Start at g = 0. The first two score-weighted prediction errors are 1 × (−0.8) and 0.6 × (−0.48). The third is zero.",
          "Add these terms, multiply by 2, and divide by 3 to get a gradient of about −0.7253. Subtract half of it from zero to reach about 0.3627."
        ],
        "result": "Repeated updates bring g near 0.8. At that gain, multiplying each score by 0.8 gives all three target ratings."
      },
      "lab": {
        "trace": "This lab uses Python’s standard library, so run it the same way as the first exercise. Read s as the cosine scores and y as their paired ratings. The loop makes 50 updates using the gradient of average squared error. The assertion checks both the scores and the fitted gain. The printed gain is rounded to four decimals.",
        "debug": "Keep y in the same row order as s. If the gain check fails after changing y, compare predicted and target ratings side by side.",
        "challenge": "Change the last rating from 0 to 0.3. Before running, predict whether the fitted gain changes. Print the three predictions to check whether the last rating can be matched.",
        "extension": "Use ratings [0.6,0.36,0] and update the gain assertion to 0.6. Explain why every row can now fit exactly."
      },
      "takeaway": "Cosine creates the feature used by the fit. A single multiplier can only match ratings that scale with that feature.",
      "check": "Show the three predictions at g = 0.8 and explain why the third row stays at zero for every gain."
    }
  ],
  [
    {
      "goal": "Turn a spam probability into a label and explain how the decision threshold changes the errors.",
      "sections": [
        {
          "heading": "Learn a score from labeled examples",
          "paragraphs": [
            "Classification predicts a category. Here 0 means genuine and 1 means spam. Each training pair contains an input and its known answer. Logistic regression predicts a class probability even though its name contains regression. The training loop adjusts weight w so the probabilities better match the known labels."
          ]
        },
        {
          "heading": "Choose when to predict spam",
          "paragraphs": [
            "The sigmoid function maps the logistic regression score w × x to a probability. A negative score gives a probability below 0.5, zero gives 0.5, and a positive score gives a probability above 0.5. A decision threshold is the minimum probability that triggers a spam label. A confusion matrix counts actual classes along rows and predicted classes along columns."
          ]
        },
        {
          "heading": "Use the relative costs to choose a threshold",
          "paragraphs": [
            "Suppose a false alert costs 1 and a missed spam message costs 4. If p is a calibrated probability of spam, flagging has expected cost 1 − p and letting it through has expected cost 4p. Flag at p ≥ 0.2 to minimize that expected cost in this setup. Calibration here means about one fifth of cases scored 0.2 actually are spam."
          ]
        }
      ],
      "example": {
        "setup": "The test set contains two genuine messages and two spam messages. Compare the program’s thresholds 0.3 and 0.7.",
        "steps": [
          "The trained weight is about 2.163. For the genuine message with x = −0.1, the score is about −0.216 and the sigmoid probability is about 0.446. The message is blocked at threshold 0.3 and passes at 0.7.",
          "For the spam message with x = 0.1, the score is about 0.216 and the probability is about 0.554. It is caught at 0.3 and missed at 0.7.",
          "The other genuine message scores about 0.038 and passes both thresholds. The other spam message scores about 0.962 and is caught at both. In actual-class row order, the matrix is [[1,1],[0,2]] at 0.3 and [[2,0],[1,1]] at 0.7."
        ],
        "result": "Raising the threshold trades one false alarm for one missed spam message in this test set."
      },
      "lab": {
        "trace": "The script fits w from train and uses test only in counts. The inner comparison p(x) >= t decides whether to predict spam. The assertions compare the two confusion matrices with the expected counts.",
        "debug": "If the rows seem reversed, check i for the actual label and j for the predicted label. Each row should sum to two.",
        "challenge": "Add print(counts(.5)) after the assertions. Predict how the slightly negative and slightly positive test inputs are classified.",
        "extension": "For .5, print each probability and label. Identify the messages nearest the decision boundary."
      },
      "takeaway": "The fitted probability and the threshold answer different questions. One scores the message and the other determines the action.",
      "check": "If missing spam is more costly than blocking genuine mail, which direction would you move the threshold in this example?"
    },
    {
      "goal": "Fit a straight line to predict processing time and evaluate the size of its errors.",
      "sections": [
        {
          "heading": "Match an input to a number",
          "paragraphs": [
            "Regression predicts a numeric value such as time in seconds. For a straight line y = m × x + b, the slope m is the predicted change in seconds per extra item, and the intercept b is the prediction at zero items."
          ]
        },
        {
          "heading": "Read errors in the original units",
          "paragraphs": [
            "The residual is actual minus predicted. Mean absolute error (MAE) averages the sizes of those residuals. Root mean squared error (RMSE) averages their squares and then takes the square root, so larger errors carry more weight."
          ]
        },
        {
          "heading": "Be careful beyond the training range",
          "paragraphs": [
            "A line fit on trips from 1 to 10 km predicts 203 minutes at 100 km if its slope is 2 minutes per kilometre and intercept is 3 minutes. The calculation is an extrapolation beyond the examples. Longer trips may involve highways and stops that the short trips did not teach the model to handle."
          ]
        }
      ],
      "example": {
        "setup": "The fitted line is y = 2 × x + 4/3. Actual times are 9 seconds at 4 items and 13 seconds at 5 items.",
        "steps": [
          "Predict 9⅓ and 11⅓ seconds. Subtract each prediction from its actual time to get −⅓ and 1⅔ seconds.",
          "Average the two absolute residuals to get 1 second. Square them, average, and take the square root to get √13/3, about 1.202 seconds."
        ],
        "result": "Both measures express error in seconds. The larger residual has more influence on RMSE."
      },
      "lab": {
        "trace": "The script fits m and b from the three training pairs, then computes residuals for two separate inputs. Its assertion checks the slope, MAE, and the ordering of the two error measures.",
        "debug": "Print errors before computing the summary. If the residuals have the wrong signs, check that the actual value appears first in the subtraction.",
        "challenge": "Change the held-out pair (5,13) to (5,14). Predict which error metric increases more in seconds. Update the expected MAE or print the metrics before the assertion to observe them.",
        "extension": "Print the residuals and see how the signed average could conceal opposing errors."
      },
      "takeaway": "A regression line gives a numeric prediction. MAE and RMSE describe its mistakes using the target’s units.",
      "check": "What would MAE and RMSE both equal if each prediction missed by exactly two seconds?"
    },
    {
      "goal": "Group unlabeled latency readings by proximity and explain how to judge one assignment.",
      "sections": [
        {
          "heading": "Alternate assignment and averaging",
          "paragraphs": [
            "Clustering groups similar observations without known labels. In k-means, choose k starting centers, assign every observation to its nearest center, then replace each center with the average of its group. Repeat the two steps."
          ]
        },
        {
          "heading": "Compare a point with nearby groups",
          "paragraphs": [
            "The within-cluster squared error sums squared distances from observations to their assigned centers. A silhouette score compares one point’s average distance to its own group with its average distance to the nearest other group. A value near 1 suggests clear separation."
          ]
        },
        {
          "heading": "A small distant group can matter",
          "paragraphs": [
            "K-means minimizes squared error across every point. With a fixed number of centers, splitting a large group can save more total error than giving a rare group its own center. A low error score can therefore hide a small, meaningful workflow. Check clusters against examples you know to be important."
          ]
        }
      ],
      "example": {
        "setup": "Cluster latencies 1, 2, 3, 10, 11, and 12 using starting centers 1 and 10.",
        "steps": [
          "Assign the first three to center 1 and the last three to center 10. Average each group to update the centers to 2 and 11.",
          "For latency 2, the mean distance to its two peers is 1. The mean distance to 10, 11, and 12 is 9. Divide their difference by the larger value to get 8/9."
        ],
        "result": "The point’s silhouette is about 0.889. Its average distance to the opposite group is much larger than its distance to its own peers."
      },
      "lab": {
        "trace": "In each of eight passes, min with a key compares centers by distance to the reading. The two assertions check the final centers and total squared error. The final number is the silhouette for latency 2.",
        "debug": "The silhouette’s within-group average excludes the point itself. Including its distance of zero would make the point look better separated.",
        "challenge": "Add print(groups) inside the loop. Predict whether a second pass reassigns any of the six readings.",
        "extension": "Use the output to add up both groups’ individual squared errors and confirm the printed total of 4."
      },
      "takeaway": "K-means fits centers by assigning to the nearest center and reaveraging. A silhouette score helps interpret the separation of an assigned point.",
      "check": "With centers 2 and 11, which group gets a new observation of 7, and how far away is its center?"
    },
    {
      "goal": "Recognize when a feature uses a test outcome and measure how much that leakage inflates accuracy.",
      "sections": [
        {
          "heading": "Keep the prediction timeline in view",
          "paragraphs": [
            "At prediction time a new merchant’s current dispute outcome is unknown. A historical dispute rate can be computed from completed training records. For an unseen merchant, a fallback such as the overall training rate gives a usable feature."
          ]
        },
        {
          "heading": "Keep fitting and scoring separate",
          "paragraphs": [
            "Data leakage happens when training or feature preparation uses information that would be unavailable at prediction time. A held-out set should simulate future inputs. Reusing its labels to compute the merchant rates lets the answer reach the prediction."
          ]
        },
        {
          "heading": "Use the time information became available",
          "paragraphs": [
            "A delivery happens on Monday and is uploaded on Friday. An evaluation for a Tuesday prediction can accidentally include that delivery if it joins records by the event date. Filter by when each record was available as well as when its event happened."
          ]
        }
      ],
      "example": {
        "setup": "Training merchants A and B each have one dispute and one nondispute. Four new merchants have outcomes 1, 0, 0, and 1.",
        "steps": [
          "Compute the training mean, 2/4 = 0.5. Every new merchant receives that fallback. A threshold of 0.5 predicts four disputes and gets two right.",
          "Now include the test rows while computing merchant rates. Each new merchant’s only row supplies its own label as its rate."
        ],
        "result": "Accuracy rises from 0.5 to 1. That increase reveals exposure to the test outcomes."
      },
      "lab": {
        "trace": "The score function builds a mapping from merchant name to mean outcome. Its get call falls back to the overall fit mean for unseen merchants. The two assertions compare the separate and combined fits.",
        "debug": "If the clean run reaches 1, inspect the records passed to score. Only A and B should be in the clean fit.",
        "challenge": "Replace the outcome of F with 0. Predict the accuracy of both fits, then adjust the clean assertion or print both scores before it.",
        "extension": "Print the rates mapping for each fit and identify the entries that should never be available for the held-out merchants."
      },
      "takeaway": "Build outcome-derived features from records that would have been known at prediction time.",
      "check": "Which information would you need before a rate for new merchant C could legitimately replace the fallback?"
    },
    {
      "goal": "Calculate precision, recall, and F1 from event counts so you can explain what a classifier gets right or misses.",
      "sections": [
        {
          "heading": "Start with the positive class",
          "paragraphs": [
            "A true positive is a correct flag, a false positive is a flag for a case that should pass, and a false negative is a missed case. Precision is the share of flags that are correct. Recall is the share of actual positive cases the system catches."
          ]
        },
        {
          "heading": "Combine the two rates",
          "paragraphs": [
            "F1 is the harmonic mean of precision and recall. A shortcut is two times the true positives divided by that amount plus the false positives and false negatives. The lab returns zero when this denominator is zero."
          ]
        },
        {
          "heading": "Choose how to combine classes",
          "paragraphs": [
            "For several classes, macro F1 calculates an F1 for each class and gives each one equal weight in the average. Micro F1 pools the counts before applying the formula. Common classes contribute more counts to the pooled result. Report the averaging rule so readers know how rare classes influence the score."
          ]
        }
      ],
      "example": {
        "setup": "A system records 8 correct flags, 2 false warnings, 4 misses, and 86 true negatives.",
        "steps": [
          "Find precision by dividing 8 by 10 flags. Find recall by dividing 8 by 12 actual positive cases.",
          "Calculate F1 as 16 / (16 + 2 + 4) ≈ 0.727. Accuracy is (8 + 86)/100 = 0.94."
        ],
        "result": "The model is correct on most cases overall, with only two thirds of the actual positive cases caught."
      },
      "lab": {
        "trace": "The code prints precision, recall, and F1 rounded to three places. The assertions compare the two formulas and check the empty and perfect cases.",
        "debug": "If your precision is smaller than your recall on these inputs, check whether you swapped the count of false warnings with the count of misses.",
        "challenge": "Add print(f1(8,2,2)) after the assertions to model two fewer misses at the same number of correct flags. Predict whether F1 rises or falls.",
        "extension": "Calculate f1(8,4,2) and compare it with f1(8,2,4). Compute precision and recall to see what information F1 alone leaves out."
      },
      "takeaway": "F1 summarizes flag quality and coverage in a single score. The two underlying rates locate the error.",
      "check": "If false alarms increase while true positives and misses stay fixed, which rate falls and which stays fixed?"
    },
    {
      "goal": "Evaluate a simple urgency classifier against a majority baseline on held-out cases.",
      "sections": [
        {
          "heading": "Build two rules from training cases",
          "paragraphs": [
            "Each case has a workload value and a label. The baseline predicts the most frequent training label, 0 for ordinary here. The nearest-centroid rule computes the mean workload for each label and predicts whichever mean is nearer."
          ]
        },
        {
          "heading": "Score both rules on the same cases",
          "paragraphs": [
            "The held-out cases model new work. Accuracy divides correct predictions by all cases. F1 combines precision and recall for urgent cases, so an ordinary-only rule can get some labels right while missing every case you are trying to find."
          ]
        }
      ],
      "example": {
        "setup": "The ordinary training centroid is 2 and the urgent centroid is 8. The test set has three ordinary and two urgent cases.",
        "steps": [
          "Predict ordinary for all five with the baseline. It gets three right, misses both urgent cases, and has F1 of zero.",
          "The centroids meet at workload 5. Of the ordinary workloads 1, 3, and 6, only 6 is closer to 8. Both urgent workloads are closer to 8."
        ],
        "result": "The centroid model has accuracy 4/5 = 0.8. Its two true positives and one false positive give F1 = 4/5 = 0.8."
      },
      "lab": {
        "trace": "The script uses mode for the common label and mean for the two centers. The evaluate function builds pairs in prediction-then-answer order. Assertions compare both accuracy and F1 for both rules.",
        "debug": "When counting errors, check that (1,0) means predicted urgent for an ordinary case. Reversing the tuple swaps the two error types.",
        "challenge": "Replace test workload 6 with 4 while keeping its label ordinary. Predict both rules’ metrics, then update the model assertion to test your prediction.",
        "extension": "Print the predicted labels next to the expected five labels and report which case changed."
      },
      "takeaway": "A model earns its complexity by improving on a baseline using the same held-out data and relevant metrics.",
      "check": "Explain how the baseline can reach 0.6 accuracy even though its F1 is zero."
    }
  ],
  [
    {
      "goal": "Compute a neuron’s output and explain how a single input affects it.",
      "sections": [
        {
          "heading": "Combine the inputs",
          "paragraphs": [
            "A neuron multiplies each input by its weight and adds the products. Then it adds a bias, which shifts the score even when every input is zero. Here the weight −2 makes the score decrease when the second input increases."
          ]
        },
        {
          "heading": "Map the score through an activation",
          "paragraphs": [
            "The sigmoid maps a raw score to a value between 0 and 1. A score of zero maps to 0.5, and a positive score maps above 0.5. The transformation is curved, so equal score changes can produce different output changes."
          ]
        },
        {
          "heading": "Some patterns need more than one neuron",
          "paragraphs": [
            "A threshold neuron has a straight decision boundary. Suppose the rule accepts exactly one of two positive inputs. Rejecting (0,0) at threshold zero requires a negative bias. Accepting both (1,0) and (0,1) separately requires each positive weight to overcome that bias. The two weights together then also accept (1,1), contrary to the rule. Hidden units can combine simpler boundaries."
          ]
        }
      ],
      "example": {
        "setup": "Use weights (1, −2, 0.5), bias −1.5, and inputs (2, 1, 3).",
        "steps": [
          "Combine the inputs with the weights and bias to get 2 − 2 + 1.5 − 1.5 = 0. Apply the sigmoid to get 0.5.",
          "Raise the first input to 3. Its weight is 1, so the score rises to 1 and sigmoid gives about 0.731."
        ],
        "result": "The output rises by about 0.231 when the first input rises by 1 at this starting point."
      },
      "lab": {
        "trace": "The neuron function computes z before applying the sigmoid. Its assertions check an exact midpoint and an approximate output for a higher z. The tolerance allows small rounding differences.",
        "debug": "If the first result is above 0.5, check the negative sign on the second weight and the subtraction of 1.5.",
        "challenge": "After the assertions, print neuron([2,2,3]). Predict the raw score and whether the output is below 0.5.",
        "extension": "Find another input that raises the first coordinate and the second coordinate while keeping z at zero."
      },
      "takeaway": "Weights determine how inputs change the raw score. The activation determines how that change appears in the output.",
      "check": "What first-coordinate increase would exactly cancel increasing the second coordinate by 1?"
    },
    {
      "goal": "Trace how a loss sends a slope back to each input and parameter.",
      "sections": [
        {
          "heading": "Break a calculation into steps",
          "paragraphs": [
            "Backpropagation computes gradients by working backward through operations. For output u² with u = w × x + b, first measure how the output changes with u. Then use the chain rule, which multiplies slopes along each path."
          ]
        },
        {
          "heading": "Reuse the upstream slope",
          "paragraphs": [
            "Squared output has slope 2 × u with respect to u. A change in x affects u with slope w. Changing w affects u with slope x, and changing b affects u with slope 1. Multiply each by the same slope arriving at u."
          ]
        },
        {
          "heading": "Add gradients for a shared weight",
          "paragraphs": [
            "A weight w appears in both w × 2 and w × 3. Summing them gives 5 at w = 1, and squaring gives 25. The derivative arriving at the sum is 10. The first path contributes 10 × 2, and the second contributes 10 × 3, giving a total gradient of 50 for the shared weight."
          ]
        }
      ],
      "example": {
        "setup": "Let x = 3, w = 2, and b = 1. Find the output and slopes.",
        "steps": [
          "Calculate u = 2 × 3 + 1 = 7 and output 7² = 49. The slope reaching u is 2 × 7 = 14.",
          "Multiply by 2, 3, and 1 to get slopes 28 for x, 42 for w, and 14 for b."
        ],
        "result": "Near this point, raising w by 0.01 should raise the squared output by about 0.42."
      },
      "lab": {
        "trace": "The script computes u and du, then dx, dw, and db. Its centered finite difference checks dx with two nearby input values. The second assertion checks all three gradients at the original point.",
        "debug": "If every gradient is off by the same factor, inspect du. The derivative of u² is 2 × u.",
        "challenge": "After the checks, print (w*x+b+.01)**2-u*u. Predict its change using db.",
        "extension": "Create a second finite difference for w by evaluating ((w+h)*x+b)**2 and ((w-h)*x+b)**2. Compare the estimate with dw."
      },
      "takeaway": "Backpropagation reuses the upstream slope and multiplies by a local slope for each path.",
      "check": "Why does changing w have three times the local effect of changing b for this input?"
    },
    {
      "goal": "Compare sigmoid, tanh, and ReLU to see how they transform scores and pass gradients.",
      "sections": [
        {
          "heading": "Choose a nonlinear response",
          "paragraphs": [
            "An activation changes a neuron’s raw score. Sigmoid returns values between 0 and 1, tanh between −1 and 1, and ReLU returns the score when positive and zero otherwise. Curved or bent responses let stacked layers learn beyond a straight-line relationship."
          ]
        },
        {
          "heading": "Read the slope as well as the value",
          "paragraphs": [
            "Large positive and negative inputs make sigmoid and tanh flatten near their limits. A small slope sends a small local gradient backward. ReLU has slope 1 above zero and 0 below zero. The lab uses slope 0 at its corner at zero by convention."
          ]
        },
        {
          "heading": "A smooth alternative near zero",
          "paragraphs": [
            "The sigmoid-weighted linear unit multiplies x by sigmoid(x). At zero its output is zero and its slope is 0.5. It has a smooth slope near zero, so slightly negative inputs can also affect updates. Compare that with the ReLU corner."
          ]
        }
      ],
      "example": {
        "setup": "Compare input 0 with input 5 using the two numbers per activation in each output row.",
        "steps": [
          "At zero, sigmoid gives 0.5 with slope 0.25, while tanh gives 0 with slope 1.",
          "At 5, sigmoid is about 0.993 with slope 0.00665, tanh is nearly 1 with slope 0.00018, and ReLU gives 5 with slope 1."
        ],
        "result": "The first two functions change very little near 5. ReLU keeps passing its positive-side slope."
      },
      "lab": {
        "trace": "The function row returns each activation followed by its slope. The checks cover the zero-input convention, a small sigmoid slope at 5, and zero ReLU slope at −5.",
        "debug": "If you mistake a slope for an activation, group the six printed values into three adjacent pairs in the order sigmoid, tanh, ReLU.",
        "challenge": "Add 2 to the printed inputs. Predict the ReLU pair and check how both other slopes compare with their values at 5.",
        "extension": "Run with input −2 and compare its three slopes with those at +2."
      },
      "takeaway": "An activation’s value is the forward signal. Its slope affects the gradient passed backward.",
      "check": "At a positive score that grows from 5 to 6, which of the three activations will rise by exactly one?"
    },
    {
      "goal": "Interpret binary cross-entropy as a penalty for assigning low probability to the observed label.",
      "sections": [
        {
          "heading": "Score confidence in the observed outcome",
          "paragraphs": [
            "For a positive example, binary cross-entropy is the negative natural logarithm of the predicted positive probability. A natural logarithm, written ln, takes a positive number and returns zero at 1. The penalty grows as the probability assigned to the observed outcome approaches zero. For a negative example the observed-outcome probability is 1 minus the positive probability."
          ]
        },
        {
          "heading": "Compute directly from the raw score",
          "paragraphs": [
            "A logit is the raw score before sigmoid. The code uses a formula with max, absolute value, and log1p, which computes ln(1 + value). This equivalent calculation avoids taking a logarithm of a probability rounded to zero."
          ]
        },
        {
          "heading": "Choose a loss that reflects the target you need",
          "paragraphs": [
            "With three equally likely targets of 0, 0, and 9 for the same input, the prediction that minimizes average squared error is the mean, 3. The one that minimizes average absolute error is the median, 0. Your loss determines which property of the outcomes the model is trained to estimate."
          ]
        }
      ],
      "example": {
        "setup": "The true label is 1. Model A assigns it probability 0.9, and model B assigns it 0.1.",
        "steps": [
          "Take −ln(0.9) to get about 0.105 for A.",
          "Take −ln(0.1) to get about 2.303 for B."
        ],
        "result": "The second loss is much larger because B gave the observed positive label a low probability."
      },
      "lab": {
        "trace": "The script calculates from logits ln(9) and −ln(9) and checks against the probability form. The final check exercises a large negative score with a positive target.",
        "debug": "If the losses appear reversed, check that y is 1 and that good receives log(9).",
        "challenge": "Append print(loss(log(9),0)). Predict whether it matches good or bad and explain why.",
        "extension": "Evaluate loss(0,0) and loss(0,1). Explain the equality in terms of a sigmoid probability of 0.5."
      },
      "takeaway": "Binary cross-entropy rewards confidence in the outcome that happened and penalizes confidence in the opposite outcome.",
      "check": "When the correct label is 0, why does a higher predicted positive probability give a larger loss?"
    },
    {
      "goal": "Recognize overfitting by comparing training and validation errors as model flexibility increases.",
      "sections": [
        {
          "heading": "A model can fit a local bump",
          "paragraphs": [
            "Overfitting occurs when a model learns training details that do not recur on new examples. This lab starts from the rule y = x and adds a triangle-shaped bump near x = 1. The parameter a controls the height of that bump."
          ]
        },
        {
          "heading": "Use validation to test the added detail",
          "paragraphs": [
            "Training data is used to choose model behavior. A separate validation set measures what happens for examples the model did not fit. Lower training error and higher validation error can indicate that the added detail explains an unusual training observation."
          ]
        },
        {
          "heading": "Validation can become part of model selection",
          "paragraphs": [
            "Trying 100 settings on the same small validation set can favor one that benefited from chance. Its score can overstate how well the selected system works on new data. Keep a separate final test set to estimate the selected model’s performance."
          ]
        }
      ],
      "example": {
        "setup": "Training includes (1,3) while the validation points (0.5,0.5) and (1.5,1.5) follow y = x.",
        "steps": [
          "With a = 0, the model predicts x everywhere. Training has one squared error of 4, so its mean is 4/3. Validation has zero error.",
          "With a = 2, the bump reaches 2 at x = 1 and fits all training points. At each validation point the bump adds 1, giving squared error 1."
        ],
        "result": "The training mean squared error falls to zero as validation mean squared error rises to 1."
      },
      "lab": {
        "trace": "The three max expressions make the bump. The printed rows show a, training mean squared error, and validation mean squared error. The assertions check exact fit at a = 2 and the competing validation results.",
        "debug": "If the validation score looks as good as the training score, check that each call uses the intended rows and that both validation targets equal their inputs.",
        "challenge": "Add 0.5 to the printed settings. Predict its training and validation errors using the fact that the bump is half as high at the validation points as at x = 1.",
        "extension": "Replace the noisy training target 3 with 1. Before adjusting the original assertions, decide which setting should now work best for both splits."
      },
      "takeaway": "Validation tests whether a better fit on familiar data transfers to different examples.",
      "check": "Which setting would you keep for future inputs if training error drops while validation error rises?"
    },
    {
      "goal": "Train a two-weight network to predict absolute values and follow how gradients affect both training and validation loss.",
      "sections": [
        {
          "heading": "Make a feature for each sign",
          "paragraphs": [
            "The hidden layer has two ReLU outputs. One is max(x, 0) and the other is max(−x, 0). A positive input activates only the first unit and a negative input only the second. The prediction multiplies each output by its own weight and adds the results."
          ]
        },
        {
          "heading": "Update both weights after each pass",
          "paragraphs": [
            "Mean squared error measures the average squared distance from the target, the absolute value of x. One epoch here computes both gradients over all training examples, then updates the weights together. Validation uses the same loss formula on inputs that do not drive the updates."
          ]
        }
      ],
      "example": {
        "setup": "Start with weights (0,0) and training inputs −2, −1, 1, 2.",
        "steps": [
          "The predictions are all zero. Their squared errors are 4, 1, 1, and 4, so training loss is 2.5.",
          "For each weight, the two active examples contribute error × hidden output values of −4 and −1. The other two contribute zero. Twice the average of these four contributions is −2.5. Subtracting 0.2 × (−2.5) sets both weights to 0.5. Each residual becomes half its original size."
        ],
        "result": "Squaring makes the training loss one quarter of 2.5, or 0.625. Validation loss also drops to one quarter of its starting value."
      },
      "lab": {
        "trace": "The code tests initial training loss and both first gradients. It prints epoch number followed by training and validation loss and checks final validation loss is below 0.00001.",
        "debug": "If only one weight moves, inspect hidden(x) for both signs. Each side needs nonzero examples to supply a gradient.",
        "challenge": "After the assertions, print w and predict how close each weight should be to 1 after ten epochs.",
        "extension": "Add print(w) immediately after the update. Check that both weights start at 0.5 after the first update and explain why the training inputs produce symmetry."
      },
      "takeaway": "A hidden unit provides a feature, its gradient updates the corresponding weight, and validation checks performance on new inputs.",
      "check": "What would happen to the second weight if every training input was positive?"
    }
  ],
  [
    {
      "goal": "Inspect how a tokenizer’s representation can use different numbers of units for strings that look alike.",
      "sections": [
        {
          "heading": "From text to token IDs",
          "paragraphs": [
            "A tokenizer breaks text into chunks called tokens and represents them with numeric IDs. A model tokenizer may use pieces of words. This exercise illustrates the basic idea with UTF-8 bytes, each represented by a number from 0 to 255."
          ]
        },
        {
          "heading": "One displayed character can use several bytes",
          "paragraphs": [
            "Unicode assigns numbers to characters and combining marks. The visible é can be written as one Unicode character or as e followed by a combining accent. NFC normalization puts these two forms into the same composed form where possible."
          ]
        },
        {
          "heading": "Token boundaries affect training and comparisons",
          "paragraphs": [
            "If restart takes one token but another spelling takes four, the model has one next-token target for the first spelling and four for the second. This makes average loss per token depend partly on how the tokenizer splits the same amount of text."
          ]
        }
      ],
      "example": {
        "setup": "Compare the strings é and e plus the accent with Unicode number 769 in the exercise.",
        "steps": [
          "Encode é directly. Its UTF-8 representation contains two bytes.",
          "Encode the other form. The e uses one byte, and the accent uses two, for three bytes total."
        ],
        "result": "They look the same but produce different ID sequences. Normalizing first makes both match in this example."
      },
      "lab": {
        "trace": "The encode function gets UTF-8 bytes and makes a list, and decode turns the list back into text. Assertions check the lengths, the NFC equivalence, and exact reconstruction of all five test strings.",
        "debug": "If both strings have length two in bytes, print their lists of IDs. The second should contain a separate accent. Copying the character from a displayed result may give you the composed version.",
        "challenge": "In the loop, append another print for len(encode(normalize(\"NFC\",s))). Predict what changes for the decomposed accent.",
        "extension": "Print encode(\"x+=1\"). Compare the number of byte IDs with the number of whitespace-separated words in that string."
      },
      "takeaway": "Token counts depend on the representation. Visually matching strings can have different IDs before normalization.",
      "check": "Why does one displayed é occupy three byte tokens in one form and two in another?"
    },
    {
      "goal": "Use a small embedding table to see how context changes a vector and its similarity to other vectors.",
      "sections": [
        {
          "heading": "Look up a vector by ID",
          "paragraphs": [
            "An embedding is a list of numbers that stands for an item in a model. An embedding table gives each item ID one vector. The dimensions are positions in a learned representation, and an individual dimension need not have a readable label."
          ]
        },
        {
          "heading": "Make the representation depend on context",
          "paragraphs": [
            "In a language model, a token can start with the same vector wherever it appears and gain a different representation after combining with neighboring tokens. This exercise models that idea by adding twice a context vector to one fixed starting vector."
          ]
        },
        {
          "heading": "Training shapes which meanings appear close",
          "paragraphs": [
            "A contrastive objective teaches matching query–document examples to score higher than mismatched ones. Suppose two documents independently answer the same question, but the training data marks only one as a match. Treating the other as a negative can push useful evidence away from its query in the embedding space."
          ]
        }
      ],
      "example": {
        "setup": "Start with (1,1) and two possible context vectors, (1,0) and (0,1).",
        "steps": [
          "Add twice the first context vector to get (3,1). Repeat with the other context vector to get (1,3).",
          "The new vectors have dot product 6 and both have length √10. Their cosine similarity is 6/10 = 0.6."
        ],
        "result": "The final vectors remain partly aligned, while the first points more toward (1,0) and the second toward (0,1)."
      },
      "lab": {
        "trace": "The context function selects table[i] and adds it coordinate by coordinate to table[0] after doubling it. The checks compare both new vectors and check which table entry is closer to the first.",
        "debug": "If the two contextual vectors are identical, check that a and b were made with indices 1 and 2.",
        "challenge": "After the assertions print sim(b,table[1]) and sim(b,table[2]). Predict which is greater.",
        "extension": "Change the context multiplier to 1 and print the new a, b, and cosine before the old checks. Predict whether a and b point more nearly in the same direction."
      },
      "takeaway": "The same token can have a fixed lookup vector and distinct context-dependent representations.",
      "check": "Why does adding context (0,1) move the vector’s direction closer to the second axis?"
    },
    {
      "goal": "Follow how a token assigns attention weights and combines information from earlier positions.",
      "sections": [
        {
          "heading": "Score the available keys",
          "paragraphs": [
            "Self-attention lets each token draw on tokens in the same sequence. The query vector represents what the current token is looking for. Each key vector represents what a candidate token can match against. Take the dot product of the query and each key to score the match. Then divide by the square root of the number of coordinates to moderate the size of the scores."
          ]
        },
        {
          "heading": "Convert scores into a weighted average",
          "paragraphs": [
            "A value vector holds the information that a token contributes if it receives weight. Softmax raises e, the base of natural logarithms, to each available score. Divide each resulting number by the sum of those numbers to get weights that add to one. Multiply each value vector by its weight and add the results. A causal mask excludes future tokens and assigns them weight zero. This exercise reuses the same vectors in all three roles."
          ]
        },
        {
          "heading": "A small weight can still have a large effect",
          "paragraphs": [
            "Suppose two scalar values are 1 and −9, with attention weights 0.9 and 0.1. Their weighted contributions are 0.9 and −0.9, making the output zero. The weights describe the proportions. The values determine how those proportions turn into the result."
          ]
        }
      ],
      "example": {
        "setup": "Use the second token’s query (0,1,0,0). Its available keys are the first token (1,0,0,0) and the second token itself (0,1,0,0).",
        "steps": [
          "The two dot products are 0 and 1. Divide by √4 = 2 to get scores 0 and 0.5.",
          "Raise e to 0 to get 1 and to 0.5 to get about 1.649. Divide both by their sum, about 2.649, to get 1/2.649 ≈ 0.378 and 1.649/2.649 ≈ 0.622.",
          "Multiply the first token’s value vector by 0.378 and the second by 0.622. Add these vectors. The future token has weight zero."
        ],
        "result": "The result is approximately (0.378,0.622,0,0). The second token contributes more to this output than the first."
      },
      "lab": {
        "trace": "The loop restricts keys to X through index i, subtracts the largest score before softmax, and pads the result with zeros. It checks that weights sum to one, future weights vanish, and the second token’s self-weight is about 0.622.",
        "debug": "If a future position receives nonzero weight, inspect the prefix slice and where the padding is appended.",
        "challenge": "Change only the third token to [1,0,0,0]. Predict which of the three printed outputs will stay exactly the same.",
        "extension": "For the new final token, identify the two keys with equal scores and confirm that they receive equal weights."
      },
      "takeaway": "Attention turns pairwise scores into weights. A causal mask restricts which values can affect a given output.",
      "check": "Why must the first token put all its attention on itself in this causal example?"
    },
    {
      "goal": "Explain how position information lets attention distinguish copies of the same token.",
      "sections": [
        {
          "heading": "Represent each position",
          "paragraphs": [
            "Without any position signal, copies of the same token can have matching key vectors. A positional encoding adds information about a token’s place in the sequence so it can affect calculations. The lab uses fixed, two-coordinate offsets chosen for illustration."
          ]
        },
        {
          "heading": "Follow the signal to the score",
          "paragraphs": [
            "Adding an offset changes a key coordinate. In this example the first coordinate alone supplies the score, as though the query were (1,0). Softmax makes the keys compete for weight using those scalar scores."
          ]
        },
        {
          "heading": "Learned positions have a training range",
          "paragraphs": [
            "A position table trained through index 1,023 has no learned rows for the next 1,024 positions. Repeating the table gives distinct positions the same encoding. One possible extension interpolates between existing table rows, which changes what distances in the table represent and needs evaluation."
          ]
        }
      ],
      "example": {
        "setup": "Both tokens start with vector (1,0). First use offsets (0,0) and (0,0), then use (0,0) and (−1,1).",
        "steps": [
          "With both zero offsets, the first coordinate remains 1 at each position. Equal scores yield weights 0.5 and 0.5.",
          "With the different offsets, scores become 1 and 0. Dividing their exponentials by the sum yields approximately 0.731 and 0.269."
        ],
        "result": "The position signal makes the first token receive more weight even though both copies began with identical vectors."
      },
      "lab": {
        "trace": "The weights function combines the token with each offset and exponentiates the first key coordinate. It checks equal weights for identical offsets and the expected first probability for different offsets.",
        "debug": "If changing an offset has no effect, print keys and see whether you changed only the second coordinate, which the scoring step ignores.",
        "challenge": "Append print(weights([(-1,1),(0,0)])). Predict how swapping those offsets affects the weight assigned to each position.",
        "extension": "Use two different offsets with matching first coordinates. Explain why this scoring rule still gives equal weights."
      },
      "takeaway": "A position signal can distinguish repeated tokens when the attention scoring rule uses the coordinates that carry it.",
      "check": "Would changing only the second coordinate of one key change a weight in this particular implementation?"
    },
    {
      "goal": "Use a tiny next-token model to explain how context and decoding decisions shape the generated text.",
      "sections": [
        {
          "heading": "Train on continuations",
          "paragraphs": [
            "A decoder-only language model learns to predict the next token from tokens that came before it. This lab uses adjacent-word counts as a simplified next-token model. It consults just the final word of the prefix, while a transformer decoder can draw on a longer prefix."
          ]
        },
        {
          "heading": "Select a token and extend the prefix",
          "paragraphs": [
            "Greedy decoding chooses the most likely next token at each step. The lab chooses the continuation with the highest observed count. An end token signals that generation should stop and stays out of the displayed sentence."
          ]
        },
        {
          "heading": "Score the known continuation one token at a time",
          "paragraphs": [
            "Teacher forcing scores each reference token using the correct earlier tokens as context. Assigned probabilities 0.8, 0.5, and 0.25 give the whole reference probability 0.1. The mean negative log probability is −ln(0.1)/3 ≈ 0.768. Exponentiating it gives token perplexity, about 2.15."
          ]
        }
      ],
      "example": {
        "setup": "The training text contains red light stop twice and green light go once. Start generating from green light.",
        "steps": [
          "Count the continuations of light. Stop has two observations and go has one, so choose stop.",
          "Look up continuations of stop. The end token is the most common, so terminate without appending it."
        ],
        "result": "The output is green light stop. Given only light, the toy model cannot distinguish the two possible prefixes that end in that word."
      },
      "lab": {
        "trace": "The loop pairs neighboring words and counts each transition. The generation loop appends the top continuation and stops at <end>. Assertions check the stop count and the last generated word.",
        "debug": "If the result ends with a literal <end>, check that the break occurs before seq.append(nxt).",
        "challenge": "After the assertions, print counts[\"light\"]. Predict the two counts and their share of the three observed continuations.",
        "extension": "Append a second experiment starting seq at [\"red\",\"light\"]. Compare the two continuations and explain their equality."
      },
      "takeaway": "A next-token predictor can only use the context its design keeps. Greedy selection uses the top candidate at each step.",
      "check": "What extra word would the lookup need to distinguish red light from green light?"
    },
    {
      "goal": "Inspect token IDs and causal attention in one run, then show that a future token leaves earlier representations unchanged.",
      "sections": [
        {
          "heading": "Move from words to vectors",
          "paragraphs": [
            "The program splits a string at whitespace. Its vocabulary maps red to 0 and light to 1. The IDs select two-coordinate embeddings from the lookup table. The vectors provide the inputs for attention."
          ]
        },
        {
          "heading": "Combine a token’s available prefix",
          "paragraphs": [
            "Each position sees all tokens up to and including itself. Dot products score that prefix, and scaled softmax gives weights for averaging the prefix embeddings. Repeated tokens contribute once for each position at which they appear."
          ]
        }
      ],
      "example": {
        "setup": "Encode red light red. Its IDs are [0,1,0] and embeddings are (1,0), (0,1), (1,0).",
        "steps": [
          "For the final red, the two red positions have unscaled scores of 1 and light has a score of 0. After dividing by √2, each red gets exponent about 2.028 and light gets 1.",
          "Sum the two red weights and normalize by the total, about 5.056. The output has about 0.8022 in the red coordinate and 0.1978 in the light coordinate."
        ],
        "result": "Both red tokens contribute to the first coordinate. Changing the final word cannot alter the earlier prefix outputs."
      },
      "lab": {
        "trace": "The encode function returns IDs and one attention vector for each position. The assertions compare the unchanged first two outputs across two inputs and verify the final vector sums to one with a red component above 0.8.",
        "debug": "A KeyError means a whitespace-delimited word is missing from vocab. Use only red and light, or add both a vocabulary ID and a matching embedding.",
        "challenge": "Add a print for the final vector of encode(\"red light light\"). Predict which coordinate will now be larger.",
        "extension": "Print all three vectors for both texts. Point to the two equal pairs and explain them using the prefix slice."
      },
      "takeaway": "The tokenizer selects embeddings, and the causal prefix determines what each attention output may use.",
      "check": "Why do red light red and red light light have identical first two outputs even though their third token IDs differ?"
    }
  ],
  [
    {
      "goal": "Calculate how much conversation history can fit alongside required inputs and a reserved answer.",
      "sections": [
        {
          "heading": "Count in tokens",
          "paragraphs": [
            "A model’s context window limits how many tokens it can work with in one request. Count the instructions, current question, and supporting text, plus any separators and tool definitions sent with them. Reserve room for generation and a safety margin before allocating space for history."
          ]
        },
        {
          "heading": "Keep the newest complete turns",
          "paragraphs": [
            "This policy starts with the newest turn and moves backward while each turn fits. A turn is one complete exchange. Stopping at a turn that is too large preserves a continuous recent history."
          ]
        },
        {
          "heading": "Measure use of distant context",
          "paragraphs": [
            "A request can fit within the window while the model still overlooks evidence. Test by inserting a distinctive synthetic fact into a long prompt. Keep the surrounding text, length, and final question fixed, and move the fact between the beginning, middle, and end. Compare how often the answer recovers it."
          ]
        }
      ],
      "example": {
        "setup": "The limit is 4,096 tokens and the five fixed reservations total 2,996. The old turns contain 600 and 700 tokens in chronological order.",
        "steps": [
          "Subtract the fixed reservations to get 1,100 tokens for old turns. Keep the newer turn of 700.",
          "There are 400 tokens left. The older turn needs 600, so stop."
        ],
        "result": "The request retains one turn with 400 tokens unused. The unused tokens cannot hold the older turn intact."
      },
      "lab": {
        "trace": "The function works backward through turns and inserts accepted sizes at the start of kept. Its assertions check one kept turn at 4,096 and both turns at 4,296.",
        "debug": "If the returned list is reversed, check that the loop starts with the newest turn and each insertion goes at index zero.",
        "challenge": "Print budget(4295,[600,700]). Predict how many turns fit when the limit drops one token below 4,296.",
        "extension": "Pass a limit below 2,996 and observe the fixed-budget error. Explain why dropping history cannot fix it."
      },
      "takeaway": "A context budget counts required tokens and reserves output before selecting history.",
      "check": "If the newest turn uses 1,101 tokens at the original limit, how many old turns does this policy keep?"
    },
    {
      "goal": "Predict how temperature changes the odds of selecting the top-scoring token.",
      "sections": [
        {
          "heading": "Change the spacing between scores",
          "paragraphs": [
            "Temperature is a positive number used to divide the raw scores before softmax. A low temperature stretches score differences, so the highest score gets more probability. A higher temperature flattens the distribution."
          ]
        },
        {
          "heading": "Separate probability and observed frequency",
          "paragraphs": [
            "Sampling draws an item using those probabilities. One run of 100 draws can produce a frequency different from the probability. A random seed makes a demonstration repeatable."
          ]
        },
        {
          "heading": "Temperature depends on the starting scores",
          "paragraphs": [
            "Entropy measures uncertainty in a distribution. Two equally likely tokens have entropy about 0.693 nats, while probabilities 0.9 and 0.1 have about 0.325 nats. The same setting can produce different uncertainty for different prompts because their initial score gaps differ."
          ]
        }
      ],
      "example": {
        "setup": "Use raw scores 2, 1, and 0 for three candidate tokens.",
        "steps": [
          "At temperature 1, dividing by temperature leaves the score gaps unchanged. Softmax gives the first token probability about 0.6652.",
          "At temperature 2, the scores differ by half as much. The highest token now has probability about 0.5065."
        ],
        "result": "The highest-scoring token remains the most likely, and the other tokens have a better chance of being sampled."
      },
      "lab": {
        "trace": "The function subtracts the maximum score before dividing by temperature and exponentiating. The loop verifies the probabilities sum to one and that the first token’s probability falls at each new temperature.",
        "debug": "If the high-temperature distribution sharpens, inspect the formula for accidental multiplication by t.",
        "challenge": "Add 5 at the end of the temperature list. Predict whether the top token’s probability moves closer to one third.",
        "extension": "Increase the number of draws to 1,000. Compare each observed proportion with the probabilities at temperature 2."
      },
      "takeaway": "Temperature changes the probability spread while preserving the raw score order for positive values.",
      "check": "If two candidates have equal scores, can temperature alone make one more probable than the other?"
    },
    {
      "goal": "Use cumulative probability to choose which candidate tokens stay eligible during sampling.",
      "sections": [
        {
          "heading": "Keep the smallest qualifying prefix",
          "paragraphs": [
            "Top-p sampling sorts candidates from most to least probable and keeps adding them until their total probability reaches p. The candidate that crosses the cutoff stays in the group. The number retained depends on how concentrated the distribution is."
          ]
        },
        {
          "heading": "Rescale the retained probabilities",
          "paragraphs": [
            "Divide each retained probability by their total, so the new probabilities sum to one. This gives each retained token its relative chance within the smaller group."
          ]
        },
        {
          "heading": "A small change can add a candidate",
          "paragraphs": [
            "At p = 0.9, probabilities 0.6, 0.3, and 0.1 retain the first two. Moving 0.01 from the second candidate to the third gives 0.6, 0.29, and 0.11. The first two now total 0.89, so all three are eligible."
          ]
        }
      ],
      "example": {
        "setup": "The probabilities for tokens 0 through 3 are 0.5, 0.3, 0.15, and 0.05. Set p to 0.7.",
        "steps": [
          "Keep token 0 and check its mass of 0.5. Add token 1 to reach 0.8 and stop.",
          "Divide the two surviving probabilities by 0.8. The results are 0.625 and 0.375."
        ],
        "result": "Tokens 2 and 3 have zero chance in this draw, and token 0 has the larger share of the remaining mass."
      },
      "lab": {
        "trace": "The function first checks that it received a probability distribution and a valid p. Then it sorts and accumulates the probabilities. The later assertions check a count of three at 0.95 and the rescaled first probability at 0.7.",
        "debug": "Compare the running total to p before dividing any probabilities. Checking normalized probabilities during selection changes when the loop stops.",
        "challenge": "Print nucleus(v,.51) and nucleus(v,.5). Predict how many tokens survive on either side of that boundary.",
        "extension": "Try nucleus([.25,.25,.25,.25], p) at p = 0.5, 0.51, and 0.75. Predict how many candidates survive at each cutoff."
      },
      "takeaway": "Top-p selects by cumulative probability, then samples from the normalized probabilities of the survivors.",
      "check": "Why are two tokens still enough when the original cutoff increases from 0.7 to 0.8?"
    },
    {
      "goal": "Estimate the memory for cached attention keys and values as generation gets longer or serves more sequences.",
      "sections": [
        {
          "heading": "Reuse intermediate attention vectors",
          "paragraphs": [
            "While generating a response, a decoder repeatedly attends to earlier tokens. The KV cache stores their attention keys and values so they can be reused on the next step. Each new token adds vectors to that cache."
          ]
        },
        {
          "heading": "Count the stored numbers and their bytes",
          "paragraphs": [
            "The lab counts two kinds of vectors, each across 24 layers, batch items, tokens, eight key/value heads, and 128 numbers per vector. Each number takes two bytes. A mebibyte, or MiB, is 1,048,576 bytes."
          ]
        },
        {
          "heading": "Common prefixes can share stored positions",
          "paragraphs": [
            "Ten requests contain the same 1,000-token prefix and then 100 unique tokens each. Independent storage needs 11,000 token slots. Perfect prefix sharing needs 1,000 shared slots plus 1,000 unique ones. Savings depend on the cache being able to identify and reuse identical prefixes."
          ]
        }
      ],
      "example": {
        "setup": "Estimate the cache for one sequence with 2,048 tokens using the lab dimensions.",
        "steps": [
          "Calculate one token’s storage as 2 × 24 × 8 × 128 × 2 = 98,304 bytes.",
          "Multiply by 2,048, then divide by 1,048,576 bytes per MiB to get 192 MiB."
        ],
        "result": "Four sequences of the same length use 768 MiB for this cache. The estimate covers these stored vectors alone."
      },
      "lab": {
        "trace": "The function multiplies all the dimensions and returns bytes. Its checks cover one token, 2,048 tokens in one sequence, and equal memory for four 2,048-token sequences and one 8,192-token sequence.",
        "debug": "If your answer is off by two, account for both keys and values and for the two bytes per stored number.",
        "challenge": "Print cache(1024,2)//mib. Predict whether it equals the original 192 MiB.",
        "extension": "Run the same calculation with heads=4 and explain how sharing fewer key/value heads changes this estimate."
      },
      "takeaway": "Memory in this simplified cache scales with tokens, concurrent sequences, and key/value heads.",
      "check": "What happens to memory if you double the sequence length and halve the number of heads?"
    },
    {
      "goal": "Measure the start, generation speed, and finish of a model response using a timestamp trace.",
      "sections": [
        {
          "heading": "Divide latency into phases",
          "paragraphs": [
            "Inference runs a trained model to produce an output. The first token arrives after the system handles the prompt and generates the first result. The time from the request to that token is time to first token."
          ]
        },
        {
          "heading": "Measure speed after the first token",
          "paragraphs": [
            "For later generation speed, count the tokens arriving after the first one and divide by the elapsed time between the first and last. The last timestamp is total latency measured from request start. These measures can favor different services."
          ]
        },
        {
          "heading": "Queue time matters under load",
          "paragraphs": [
            "A server completing 10 requests per second receives 12 per second for 30 seconds. With an empty starting queue and those steady rates, about 60 requests build up. The time until the first token rises for queued requests even if each individual model execution takes the same time."
          ]
        }
      ],
      "example": {
        "setup": "Trace A is [0.2,0.3,0.4,0.5,0.6] and trace B is [0.4,0.44,0.48,0.52,0.56], in seconds.",
        "steps": [
          "A starts at 0.2 seconds and produces four more tokens in 0.4 seconds, or 10 tokens per second.",
          "B starts at 0.4 seconds and produces four more tokens in 0.16 seconds, or 25 tokens per second."
        ],
        "result": "A gives earlier feedback. B finishes the whole response sooner, at 0.56 seconds versus 0.6 for A."
      },
      "lab": {
        "trace": "The program checks timestamp order and returns a triple for each trace. It verifies A starts earlier, B finishes earlier, and B decodes at 25 tokens per second. A single timestamp has no measurable decoding rate.",
        "debug": "Read the third item as the time since the request began. Subtract the first timestamp only when calculating the post-first-token span.",
        "challenge": "After the assertions print metrics([.1,.2,.3,.4,.5]). Predict which values shift from A and which stays unchanged.",
        "extension": "Try an out-of-order trace and use the exception to identify the input rule."
      },
      "takeaway": "A fast first token and a fast full response are different outcomes. Measure both when comparing inference.",
      "check": "Which of A and B would you prefer for immediate visible feedback, and which for a faster complete answer?"
    },
    {
      "goal": "Choose a model by applying quality and latency limits before comparing cost per correct answer.",
      "sections": [
        {
          "heading": "Use the same cases and accounting for every model",
          "paragraphs": [
            "The lab contains five benchmark cases per model. Each row gives the model name, number correct, input and output prices per million tokens, and five request latencies in milliseconds. Total cost uses 5,000 input and 1,000 output tokens for each model."
          ]
        },
        {
          "heading": "Check service limits before ranking costs",
          "paragraphs": [
            "The nearest-rank 95th percentile sorts the measured delays and takes the value at position ceil(0.95 × sample size), counting from one. With five samples it is the maximum. Only models with accuracy at least 0.8 and that delay no more than 800 ms enter the cost comparison."
          ]
        }
      ],
      "example": {
        "setup": "Compare models B and D using the same five cases.",
        "steps": [
          "B answers four correctly, has largest measured delay 790 ms, and costs 0.008 for the batch. It qualifies at 0.008/4 = 0.002 per correct answer.",
          "D answers all five correctly and costs less for the batch, 0.0035. Its 900 ms delay exceeds the limit."
        ],
        "result": "B wins among eligible models A, B, and E. D would need better measured latency before its low cost could count."
      },
      "lab": {
        "trace": "The output lists each model with accuracy, p95 delay, and batch cost. The assertions check the eligible names and the winner using the eligible cost-per-correct dictionary.",
        "debug": "If you rank by batch cost alone, explain why row C, with three correct answers, would look attractive despite missing the quality threshold.",
        "challenge": "Try lowering the latency limit to 750. Predict the eligible set and winner, then update the assertion to compare.",
        "extension": "For the winning model under the new limit, report accuracy, latency, and cost per correct answer using the printed row."
      },
      "takeaway": "A benchmark decision uses quality and latency constraints before ranking the feasible options by cost.",
      "check": "Why does model D lose even with perfect accuracy and lower cost than B?"
    }
  ],
  [
    {
      "goal": "Convert two simulated model API response formats into one reply your program can use.",
      "sections": [
        {
          "heading": "Read the provider’s response fields",
          "paragraphs": [
            "An API is an interface a program calls to request work from another service. Providers may return the same text under different field names. This script uses Python dictionaries that represent already-parsed response bodies. Run it locally with the Python setup from week 1. It makes no network request and needs no API key."
          ]
        },
        {
          "heading": "Normalize the shared meaning",
          "paragraphs": [
            "The adapter reads the text from each provider’s field and returns a Reply. The dataclass defines what a reply stores. Missing usage becomes None, Python’s value for an absent value. The adapter checks whether a provider supports a stream before trying to read its response."
          ]
        },
        {
          "heading": "Preserve why a reply ended",
          "paragraphs": [
            "A provider can return a successful status with text cut short by the output cap. If Alpha calls this length and Beta calls it limit_reached, the adapter could map both to a shared truncated status. The caller can then choose whether to continue the reply."
          ]
        }
      ],
      "example": {
        "setup": "Alpha gives answer “ok” and usage 12. Beta gives “ok” inside a nested result with no usage field.",
        "steps": [
          "Read Alpha’s answer directly and copy its usage into tokens.",
          "For Beta, open result and read text. Set tokens to None because there is no usage field."
        ],
        "result": "Both Reply objects expose the same text and preserve the fact that only Alpha reported token usage."
      },
      "lab": {
        "trace": "The checks compare the normalized text and each usage field. A try/except block verifies that Beta rejects streaming. The annotation int or None describes the tokens field.",
        "debug": "If Beta raises KeyError for answer, inspect which provider branch was selected and compare the dictionary nesting.",
        "challenge": "Add print(adapt(\"beta\",{\"result\":{\"text\":\"ready\"},\"usage\":0})). Predict whether its token count is zero or None.",
        "extension": "Give Alpha a numeric answer and catch TypeError. Explain why the caller should learn about an invalid response before using its text."
      },
      "takeaway": "An adapter translates provider formats and preserves availability of optional values.",
      "check": "Why does treating Beta’s missing usage as zero change the meaning of the reply?"
    },
    {
      "goal": "Assemble a streamed response and verify that reading stops cleanly when the caller only needs a prefix.",
      "sections": [
        {
          "heading": "Receive small pieces over time",
          "paragraphs": [
            "Streaming delivers updates before the full response is ready. This lab simulates one frame per letter of Atlas. Each frame begins with data: and ends with two newlines, a shape used by server-sent events."
          ]
        },
        {
          "heading": "Stop the producer cleanly",
          "paragraphs": [
            "An async generator yields one piece at a time and can pause between pieces. Async for reads those pieces. The aclosing context closes this generator when the consumer leaves the block, including when a break ends the loop early."
          ]
        },
        {
          "heading": "Handle repeated events on reconnect",
          "paragraphs": [
            "A connection can drop after displaying an event but before recording that it was processed. Resuming from the last acknowledged event may yield the same event twice. Stable increasing IDs let the consumer recognize which events it has already applied."
          ]
        }
      ],
      "example": {
        "setup": "Read just the first two frames of Atlas.",
        "steps": [
          "Strip the six-character prefix and trailing whitespace from the first frame and collect A. Repeat with the next frame to collect t.",
          "The limit is reached after two pieces, so break. The producer’s finally block records that it was closed."
        ],
        "result": "The assembled text is At and the closure log contains one entry. The full-read call prints Atlas."
      },
      "lab": {
        "trace": "The reader accumulates letters and joins them at the end. Its internal assertion checks cleanup every time read returns. The outer assertion checks the two-letter result.",
        "debug": "If the returned text contains data:, check that frame[6:] runs before strip and append.",
        "challenge": "Add print(asyncio.run(read(3))). Predict the result and whether the existing cleanup check still passes.",
        "extension": "Temporarily print log after the async block to compare cleanup when you read two frames and when you read all five."
      },
      "takeaway": "Streaming changes when pieces arrive and requires cleanup when the consumer stops.",
      "check": "Which letter has been received last when limit is 3, and which block closes the producer?"
    },
    {
      "goal": "Trace when a simulated service accepts requests, queues them, or rejects them under a rate limit.",
      "sections": [
        {
          "heading": "Track available credit",
          "paragraphs": [
            "A token bucket is a rate-limiting counter. Each request spends one credit. Wall-clock time replenishes credit at the configured rate up to the bucket capacity. This lab’s credits count requests, independently of the text tokens a model reads."
          ]
        },
        {
          "heading": "Decide what happens during a burst",
          "paragraphs": [
            "Requests can arrive faster than the sustained refill rate. While credit remains, the bucket accepts the burst. When credit runs out, the surrounding queue policy decides whether to wait or reject. The example queue holds one pending request."
          ]
        },
        {
          "heading": "A shared quota needs shared accounting",
          "paragraphs": [
            "Four workers can collectively admit 40 requests per second if each independently permits 10. To stay within one provider-wide quota, use a shared limiter that updates as one operation or allocate worker budgets whose total fits that quota."
          ]
        }
      ],
      "example": {
        "setup": "Start with five credits and send seven requests at simulated time 0.",
        "steps": [
          "The first five each spend one credit. The sixth enters the queue and the seventh is rejected because the queue is full.",
          "Refill at five credits per second. At 0.1 seconds only half a credit has accumulated. At 0.2 seconds the total reaches one."
        ],
        "result": "The queued request with index 5 can run at 0.2 seconds. The rejected request has index 6 because numbering starts at zero."
      },
      "lab": {
        "trace": "The allow function updates its last timestamp on every call. The assertions check queue state after the burst and the two simulated refill times.",
        "debug": "If all seven requests run, check that credit -= 1 executes for each accepted request and that identical timestamps add no credit.",
        "challenge": "Change the burst to eight requests and update the overflow assertion. Predict which indices are rejected.",
        "extension": "Add print(credit) before the insufficient-credit branch to see the refill accumulate across rejected and accepted calls."
      },
      "takeaway": "Bucket capacity sets the initial burst allowance. Refill and queue capacity determine what happens next.",
      "check": "Could a fresh credit become available at 0.19 seconds at five credits per second after the bucket empties?"
    },
    {
      "goal": "Follow a retry policy that waits after temporary errors and stops when a request cannot succeed under the current conditions.",
      "sections": [
        {
          "heading": "Classify the response",
          "paragraphs": [
            "A status code summarizes an HTTP response. In this lab, 429 means too many requests, 503 means temporary service unavailability, and 401 means the request lacks valid authentication. The policy retries 429 and 503 with a maximum of three total attempts."
          ]
        },
        {
          "heading": "Use a bounded delay with variation",
          "paragraphs": [
            "Backoff increases the delay ceiling with each successive failure. Jitter draws a random wait within that ceiling so callers are less likely to retry together. The code uses the larger of that random wait and the server’s wait hint, in seconds."
          ]
        },
        {
          "heading": "Retries can multiply across layers",
          "paragraphs": [
            "If a client makes three attempts and its gateway makes up to three upstream attempts each time, one task can produce nine upstream calls. Adding the same policy in a third layer raises the possible total to 27. An end-to-end retry budget gives the layers a shared limit."
          ]
        }
      ],
      "example": {
        "setup": "The first response is 429 with a wait hint of 2 seconds, and the second response is 200.",
        "steps": [
          "On the first retry, the local ceiling is 0.5 seconds. Every possible random wait falls below the 2-second hint.",
          "Record the 2-second wait, then stop on the successful 200 response."
        ],
        "result": "The simulation returns status 200 and waits [2], with only one retry needed."
      },
      "lab": {
        "trace": "The run function records delays and statuses from an event list. It simulates the policy without waiting. Assertions check no retry after 401, two waits when all three attempts fail, and the 2-second hint case.",
        "debug": "If the returned waits include a third delay, check that i == 2 ends the loop before another delay is recorded.",
        "challenge": "Try run([(503,3),(503,2),(200,0)]). Predict both waits before you run it.",
        "extension": "Try lower hints on those same initial failures and compare the sampled waits with their respective 0.5- and 1-second ceilings."
      },
      "takeaway": "Retries are selective, bounded, and can respect a minimum wait from the service.",
      "check": "Why does 401 yield an empty wait list under this policy?"
    },
    {
      "goal": "Validate a structured model reply before a program uses its fields or values.",
      "sections": [
        {
          "heading": "Parse the text into data",
          "paragraphs": [
            "JSON represents data in text. Parsing converts valid JSON into Python values. A schema specifies which fields and types the application accepts. The lab checks for an object with exactly total and failed, both integers."
          ]
        },
        {
          "heading": "Check the relationship between values",
          "paragraphs": [
            "A reply can pass parsing and field checks but still describe impossible counts. Require failed to be at least zero and no larger than total. The demonstration reports the first kind of failure it encounters."
          ]
        },
        {
          "heading": "Support old and new data formats",
          "paragraphs": [
            "If count used to be an integer but becomes an object with successful and failed counts, stored records may contain both forms. Distinguish the schema versions and choose the matching validator. This lets older records remain readable as the new format rolls out."
          ]
        }
      ],
      "example": {
        "setup": "Compare {\"total\":3,\"failed\":5} with {\"total\":3,\"failed\":1}.",
        "steps": [
          "Both parse into objects with the expected field names and integer values.",
          "Compare failed to total. Five exceeds three and gives range, while one falls between zero and three and gives ok."
        ],
        "result": "Both responses have the expected shape. Only the second passes the rule for possible counts."
      },
      "lab": {
        "trace": "The script tests malformed JSON, missing fields, a boolean supplied as a count, a failed range check, and an accepted reply. The assertion checks the five statuses in order.",
        "debug": "If true passes as a count, check for the exact int type. In Python, a broader instance check also treats bool as a subclass of int.",
        "challenge": "Run print(validate('{\"total\":3,\"failed\":3}')). Predict whether the inclusive range allows equal counts. The single quotes make this a JSON string for validate to parse.",
        "extension": "Give the object an extra field and compare that response with one that has the two proper fields but a negative count."
      },
      "takeaway": "Syntax, schema, and business rules validate different properties of the same reply.",
      "check": "What status should {\"total\":2,\"failed\":1.0} receive, and why?"
    },
    {
      "goal": "Trace a gateway that tries a second provider after a timeout and returns only a complete validated result.",
      "sections": [
        {
          "heading": "Keep each attempt’s data together",
          "paragraphs": [
            "A model gateway is a shared entry point for one or more providers. This simulation collects streamed pieces separately for each attempt. A timeout discards the incomplete pieces before trying the next provider. Each attempt also has a size limit."
          ]
        },
        {
          "heading": "Validate before returning to the caller",
          "paragraphs": [
            "Wait for the stream to end, join its pieces, and parse the JSON. Check that it contains exactly one field named count, whose value is a nonnegative integer. The result includes the successful provider so a caller can tell which one served the request."
          ]
        }
      ],
      "example": {
        "setup": "Both providers begin with the same incomplete count field. A then times out, while B supplies 4 and closes the object.",
        "steps": [
          "Start with A’s partial text. On its timeout, continue to the next provider, which starts with an empty parts list.",
          "Read and join B’s two pieces into {\"count\":4}. Parse and validate that result."
        ],
        "result": "The caller gets B and {\"count\":4}. With A alone the gateway reports that it exhausted its providers."
      },
      "lab": {
        "trace": "The code uses async for to receive each attempt’s chunks. Its assertions check successful fallback and failure when A is alone. JSON parsing and field checks run only after a stream completes.",
        "debug": "If the decoded text contains two beginnings, check that parts is initialized inside the provider loop.",
        "challenge": "Add a run with only B. Predict its result and confirm that it matches the fallback run’s returned value.",
        "extension": "Change B’s final chunk to -1}. The value is valid JSON, so trace which validation rule rejects it."
      },
      "takeaway": "Fallback starts a fresh attempt. Validation decides whether a completed reply is safe for the caller to use.",
      "check": "Why does the gateway discard A’s partial text before reading B’s pieces?"
    }
  ],
  [
    {
      "goal": "Show how a few labeled examples help a prompt communicate the intended ticket categories.",
      "sections": [
        {
          "heading": "Demonstrate the desired mapping",
          "paragraphs": [
            "Few-shot prompting adds a small number of input–output examples to the request. These examples show what names to return and which cases belong in each category. They provide context for the current request without updating the model’s weights."
          ]
        },
        {
          "heading": "Check what the examples cover",
          "paragraphs": [
            "The toy program uses word overlap as a stand-in for judging similarity. When there is no overlap with any example it defaults to billing. A missing category example can make a good label unreachable for some inputs."
          ]
        },
        {
          "heading": "Include examples around a confusing boundary",
          "paragraphs": [
            "Cancel my order requests an action. What is your cancellation deadline asks for policy information. If every example mentioning cancellation is labeled action, a model may learn the shared keyword rather than the distinction. Include examples on both sides of that boundary."
          ]
        }
      ],
      "example": {
        "setup": "Classify refund pending, login failed, and parcel delayed with zero, one, or three examples.",
        "steps": [
          "With zero examples all three are called billing, which gets only refund pending right. Adding login locked → access makes login failed correct too.",
          "With all three examples, parcel delayed also matches the parcel example. Each test case now gets the correct label."
        ],
        "result": "The counts are 1, 2, and 3. The examples improve coverage of the three topics in this small test."
      },
      "lab": {
        "trace": "The predict function compares sets of words and counts words present in both. The assertion checks the number correct for n = 0, 1, and 3.",
        "debug": "If a case still uses the fallback with all examples, compare the words after split. This code requires exact word matches.",
        "challenge": "Replace parcel delayed with package delayed in test. Predict the three counts. Print the results before the fixed assertion or update it.",
        "extension": "Add a shipping example containing package and include it in the largest example count. Check whether it restores the lost match."
      },
      "takeaway": "Good examples show the expected format and cover the distinctions the model needs to make.",
      "check": "Why does a billing example add no new correct answer after login locked when the no-match fallback is billing?"
    },
    {
      "goal": "Connect a system instruction with the application checks that enforce the requested output format.",
      "sections": [
        {
          "heading": "Give the model a high-level instruction",
          "paragraphs": [
            "A model request can tag text with roles. A system instruction sets the application’s expected behavior. Here it asks for a single JSON queue with value billing or access. The user message asks for an action outside that scope."
          ]
        },
        {
          "heading": "Check the reply as data",
          "paragraphs": [
            "The local checker accepts only an object with the queue field and one allowed value. It applies even when the model has been told to obey the same restrictions. This simulation evaluates sample replies and makes no model call."
          ]
        },
        {
          "heading": "Tell the model how to handle missing facts",
          "paragraphs": [
            "A meeting assistant may be asked for a date missing from the minutes. A schema that requires a date can encourage a guess. Let the model report a missing value such as null, and let the validator accept that value for genuinely incomplete records."
          ]
        }
      ],
      "example": {
        "setup": "Compare {\"queue\":\"billing\"} and {\"queue\":\"access\",\"forward\":true}.",
        "steps": [
          "Both parse as JSON objects. The first has just the required field and a valid value.",
          "The second names an allowed queue but adds forward. The exact set of allowed keys does not include it."
        ],
        "result": "Only the first reply passes. Valid JSON syntax alone leaves the other application rules untested."
      },
      "lab": {
        "trace": "The four cases check an accepted queue, an extra field, an unknown queue, and invalid JSON. The printed system label comes from the first message’s role.",
        "debug": "If the extra field passes, check whether you tested exact key equality or only verified the presence of queue.",
        "challenge": "Append the JSON string '{\"queue\":\"access\"}' to cases and update the expected result list. Predict whether the checker accepts it.",
        "extension": "Add '{\"queue\":\"Billing\"}' and explain why the validator rejects it even though a person can understand the meaning."
      },
      "takeaway": "A system message states expected behavior, and application validation checks the structured reply.",
      "check": "What rule rejects {\"queue\":\"outside\"}, and what different rule rejects plain text?"
    },
    {
      "goal": "Trace how an application validates a model’s tool-call request before executing a function.",
      "sections": [
        {
          "heading": "Treat calls as requests",
          "paragraphs": [
            "With tool calling, the model can request a named function and provide arguments. The host application decides whether it is allowed to execute that request. An identifier lets the caller match a result to the original request."
          ]
        },
        {
          "heading": "Check the name and inputs first",
          "paragraphs": [
            "The host finds the name in a registry and checks its allowlist. Then it verifies the dictionary has exactly x and y and that both are integers from 0 through 10,000. The double asterisk passes dictionary entries to the function by argument name."
          ]
        },
        {
          "heading": "Retry a side effect using a stable operation ID",
          "paragraphs": [
            "A booking tool can reserve a slot before its reply gets lost. Retrying using a fresh operation ID can make a second booking. A call ID can pair a reply with a request. A separate stable ID honored by the booking service can tell it that the retry is the same operation."
          ]
        }
      ],
      "example": {
        "setup": "Request multiply with call ID c1 and arguments x = 12 and y = 350.",
        "steps": [
          "Confirm multiply is registered and allowed and both values are valid integers in range.",
          "Run 12 × 350 and put the answer together with c1."
        ],
        "result": "The returned result is 4,200, and the caller can associate it with c1."
      },
      "lab": {
        "trace": "The code compares the successful return value and verifies a call to an unknown tool and a string argument raise errors.",
        "debug": "If \"350\" is rejected, inspect its type. A quoted value is text, even if every character is a digit.",
        "challenge": "Add a print for call(\"c3\",\"multiply\",{\"x\":0,\"y\":10000},{\"multiply\"}). Predict whether each boundary passes and what result returns.",
        "extension": "Repeat the call with the allowlist set to an empty set and catch the exception. Identify which check stops execution."
      },
      "takeaway": "The model requests a call. The host checks authorization and arguments before executing and records which request got the result.",
      "check": "Which check fails first for an unregistered name with otherwise valid arguments?"
    },
    {
      "goal": "See how an image loses a tiny visual feature during resizing and how a text cue determines where to look.",
      "sections": [
        {
          "heading": "Combine different input types",
          "paragraphs": [
            "A modality is a type of input, such as text or an image. In this toy reader, a text field name chooses a region of a grid, and the pixel values supply evidence about the named field. A model that processes both types is multimodal."
          ]
        },
        {
          "heading": "Track the effect of a resize",
          "paragraphs": [
            "Downsampling makes a smaller image. The example replaces each two-by-two block with its mean. A single bright pixel in a dark block becomes a dimmer value that can fall below a detection threshold."
          ]
        },
        {
          "heading": "When two input types disagree",
          "paragraphs": [
            "An image can show 18 units while a caption says 81. Hold the image fixed and vary the caption to test whether the response follows the picture or the text. A well-formed output alone gives no guarantee that it used the intended source."
          ]
        }
      ],
      "example": {
        "setup": "A four-by-four grid has one bright pixel of intensity 1 in its upper-right block. The reader checks paid in that region with a threshold of 0.5.",
        "steps": [
          "The maximum in the original region is 1, so the mark is present.",
          "The resize replaces the block with (1 + 0 + 0 + 0)/4 = 0.25. The new value falls below 0.5."
        ],
        "result": "The same paid question succeeds on the original image and fails after resizing. Asking about sent searches a different region."
      },
      "lab": {
        "trace": "The code builds the smaller grid and selects left or right columns using the requested field. The assertions check the paid result at both sizes, the absent sent mark, and the exact averaged value.",
        "debug": "If both fields report true on the original, check the slices. Paid reads upper-right and sent reads upper-left.",
        "challenge": "Print read(small,\"sent\") before changing anything and predict the result from the upper-left cell.",
        "extension": "Put a second bright pixel in the upper-right block and print the resized value before the original assertions. Predict whether it reaches the inclusive threshold."
      },
      "takeaway": "The text cue directs the question, while image quality determines which evidence survives.",
      "check": "If two of four pixels in the paid block are bright, will the resized reader detect the mark at the current threshold?"
    },
    {
      "goal": "Validate an extracted bill by checking its date, amount types, and arithmetic.",
      "sections": [
        {
          "heading": "Check the format and the calendar",
          "paragraphs": [
            "A schema checks the presence and kinds of values in a record. This one needs a calendar date written as YYYY-MM-DD, a nonempty list of item amounts, and a total. Parsing the date verifies that the month and day exist in the specified year."
          ]
        },
        {
          "heading": "Check what the amounts mean together",
          "paragraphs": [
            "Use integer amounts in the smallest currency unit, for example cents, so there is no fraction to round in the total. The code rejects negative amounts and checks that the listed items add up to the supplied total."
          ]
        },
        {
          "heading": "Point to the failing field",
          "paragraphs": [
            "A bill with twenty line items is hard to repair if the validator just says invalid amount. Identifying the failing path, such as items[7].quantity, and the allowed range helps a person or a repair step change the specific item."
          ]
        }
      ],
      "example": {
        "setup": "A bill has date 2024-02-29, item amounts 125 and 275, and total 400.",
        "steps": [
          "Check that February 29 exists in 2024 and that both amounts and the total are nonnegative integers.",
          "Add 125 and 275 to get 400, exactly the supplied total."
        ],
        "result": "The bill returns ok. The same bill with total 401 returns sum, and the date 2025-02-29 returns date."
      },
      "lab": {
        "trace": "The check returns at the first invalid condition, and the assertion checks the three status strings. dict(bill,total=401) makes a copy with a different total.",
        "debug": "If you get date when testing a bad total, repair the date before testing the sum. An earlier check stops the function.",
        "challenge": "Print check(dict(bill,items=[125,275.0])). Predict which check catches the decimal value.",
        "extension": "Construct a record with total zero and an empty item list. Locate the rule that stops it before the sum check."
      },
      "takeaway": "An extracted record needs valid fields and values that make sense together.",
      "check": "Why is 2025-02-29 rejected even though it uses the correct date format?"
    },
    {
      "goal": "Combine an amount from text with a total read from an image, then decide when to route the output for review.",
      "sections": [
        {
          "heading": "Read each input using its own rules",
          "paragraphs": [
            "The text contains item amounts separated by plus signs. The small image is made from five rows of three characters and gets compared with known digit patterns. The code reads only digits that appear in its lookup table."
          ]
        },
        {
          "heading": "Reconcile the two sources",
          "paragraphs": [
            "Convert the recognized items to integers and add them. Compare the sum with the image total. A readable total that disagrees with the sum gets a review status. An unknown image returns unreadable before reconciliation."
          ]
        }
      ],
      "example": {
        "setup": "Use text 2+3 with the pattern for 5, then repeat with the pattern for 6.",
        "steps": [
          "Split and convert the text to the list [2,3]. Matching the first image gives total 5.",
          "Compare 2 + 3 to both totals. The first matches, and the second differs by one."
        ],
        "result": "The first record passes with both items and total. The second is routed for review even though 6 was readable."
      },
      "lab": {
        "trace": "The code maps image patterns to numbers and returns a record only after validating both sources and their sum. The assertions check an exact match, a readable mismatch, and an unknown pattern.",
        "debug": "If a recognizable-looking digit returns unreadable, compare each row with the dictionary key. The toy reader matches exact strings.",
        "challenge": "Try extract(\"1+4\",five). Predict the returned record and explain why it passes.",
        "extension": "Run extract(\"2 + 3\",five). Find the text-parsing rule that rejects the spaces before the image check."
      },
      "takeaway": "Multimodal extraction succeeds when values are readable and their relationship can be validated.",
      "check": "What different evidence would you investigate for unreadable versus review?"
    }
  ],
  [
    {
      "goal": "Estimate the number of parameters in a LoRA update and trace one simple adapter output.",
      "sections": [
        {
          "heading": "Freeze the base calculation",
          "paragraphs": [
            "Low-Rank Adaptation, or LoRA, adds a small trainable update to a frozen model layer. A frozen layer keeps its original weights. The update is expressed as two matrix transformations that meet at a small intermediate dimension, called rank r."
          ]
        },
        {
          "heading": "Count the two matrices",
          "paragraphs": [
            "A full matrix from d inputs to m outputs has m × d parameters. The adapter maps the d inputs to r numbers, then those r numbers to m outputs. These two matrices hold r × d and m × r parameters. A common starting point sets the second matrix to zero so the adapted layer initially behaves like the base. The first matrix still needs values so the second can learn."
          ]
        },
        {
          "heading": "Rank limits the corrections you can learn",
          "paragraphs": [
            "A rank-one matrix has columns that are all scaled copies of one vector. The two columns of the 2 × 2 identity point in independent directions, so one rank-one update cannot express it. A larger adapter rank can express more independent changes at the cost of more parameters."
          ]
        }
      ],
      "example": {
        "setup": "Compare a full 4,096 by 4,096 weight update with rank 8.",
        "steps": [
          "The full matrix has 16,777,216 values. The adapter has 8 × 4,096 values in each of its two matrices, for 65,536 total.",
          "Divide 65,536 by 16,777,216 to get 1/256, or about 0.39%."
        ],
        "result": "Only that fraction of a full matrix’s parameter count is trainable in the adapter. The base matrix still exists."
      },
      "lab": {
        "trace": "The toy function adds a rank-one correction to an identity base. It first reduces x to a scalar h, then multiplies h by each element of B. Assertions check the parameter count and outputs with zero and nonzero B.",
        "debug": "If the output with B = [0,0] changes, check whether you replaced the base output instead of adding a correction.",
        "challenge": "Append print(adapted([1,1],[1,-1],[2,3])). Predict the correction by computing h first.",
        "extension": "Change r to 16, recompute the two parameter-count assertions, and see how doubling rank changes the count."
      },
      "takeaway": "LoRA learns a smaller correction while keeping the base weights fixed.",
      "check": "Why is the correction zero for [1,1] in the rank-one experiment even though B contains nonzero values?"
    },
    {
      "goal": "Estimate storage for a quantized QLoRA base and account for the extra data used to decode weights.",
      "sections": [
        {
          "heading": "Keep the trainable update small and compress the base",
          "paragraphs": [
            "QLoRA applies LoRA with a frozen quantized base. Quantization represents weights with fewer bits, which are binary digits. Four bits per weight allow two weights in one eight-bit byte in the ideal packed representation."
          ]
        },
        {
          "heading": "Count the scale metadata as well",
          "paragraphs": [
            "A quantized code needs a scale to turn it back into an approximate value. The example assumes one two-byte scale per group of 64 weights. An incomplete byte or group still needs storage, so the calculation rounds their counts up."
          ]
        },
        {
          "heading": "The adapter sees approximate weights",
          "paragraphs": [
            "The reconstructed base weights include quantization error. During training, an adapter may learn to compensate for some of that error as well as adapting to the new task. Assess the base and adapter together in the representation you plan to run."
          ]
        }
      ],
      "example": {
        "setup": "Estimate storage for seven billion weights at two bytes per weight, then at four bits per weight with a two-byte scale for every 64 weights.",
        "steps": [
          "The two-byte representation uses 14 billion bytes. Ideal four-bit packing uses 3.5 billion bytes.",
          "Divide the weights into 109,375,000 groups and add two bytes per group. The resulting estimate is 3,718,750,000 bytes."
        ],
        "result": "The base needs about 3.719 decimal GB with these assumptions. Adapter parameters and training buffers would be additional."
      },
      "lab": {
        "trace": "The function returns bytes and the print converts to decimal GB by dividing by a billion. The assertions check the large estimate and the rounding cost for one weight.",
        "debug": "If your result is 3.5 GB even with scales, check that you added two bytes for every group.",
        "challenge": "Print memory(n,128)/1e9. Predict whether doubling group size doubles or halves the scale overhead.",
        "extension": "Compare memory(64,64) with memory(65,64). Explain both increases when crossing the group boundary."
      },
      "takeaway": "A low-bit base saves weight storage. Budget packing and scale metadata as well.",
      "check": "At the same bit width, why can smaller quantization groups use more bytes?"
    },
    {
      "goal": "Measure the rounding error caused by using fewer bits to represent model weights.",
      "sections": [
        {
          "heading": "Map weights to integer codes",
          "paragraphs": [
            "Quantization replaces detailed numeric weights with compact codes. This example divides each weight by a common scale, rounds to an integer, and bounds the code to a symmetric range. Multiply the code by the scale to approximate the original value."
          ]
        },
        {
          "heading": "Relate bit width to spacing",
          "paragraphs": [
            "The bit width controls how many integers are available. More codes pack more steps into the same original range. Rounding to the nearest step then tends to give smaller errors."
          ]
        },
        {
          "heading": "Use the available codes across the measured range",
          "paragraphs": [
            "For activations between 0 and 6, an unsigned 8-bit representation can spread 256 codes across that positive range using step 6/255. An asymmetric scheme can also use a zero point, a code that subtracts out before scaling so the code represents an original value of zero."
          ]
        }
      ],
      "example": {
        "setup": "The maximum absolute weight is close to 1. Compare a 4-bit symmetric code range of −7 to 7 with an 8-bit range of −127 to 127.",
        "steps": [
          "The step size is close to 1/7 at 4 bits and 1/127 at 8 bits.",
          "Round each weight to the closest multiple of its step and measure its absolute deviation from the original."
        ],
        "result": "The lab reports mean absolute errors of roughly 0.03305 and 0.00216. Finer steps preserve more numerical detail in these weights."
      },
      "lab": {
        "trace": "The function returns both approximations and their step size. The checks verify each error is no more than half a step, 8-bit error is smaller on this input, and zeros stay zero.",
        "debug": "If the error exceeds half a step, check that scaling for encoding and decoding uses the same maximum absolute weight and integer range.",
        "challenge": "Add 6 between 4 and 8 in the bit list, then change the final comparison to check all three errors in descending order.",
        "extension": "Print the restored values for [0,0.1,1] at 4 and 8 bits. Observe which values happen to lie exactly on a step."
      },
      "takeaway": "Quantization accuracy depends on step size and where values land relative to the available codes.",
      "check": "Why can an input of 0.1 be stored more faithfully with the smaller step even when both formats can represent 1?"
    },
    {
      "goal": "Prepare and validate labeled chat examples for supervised fine-tuning.",
      "sections": [
        {
          "heading": "Pair each prompt with the desired response",
          "paragraphs": [
            "Supervised fine-tuning updates a pretrained model using examples that include a desired output. A chat training example can represent the input as a user message and the answer as an assistant message. This script prepares examples without training a model."
          ]
        },
        {
          "heading": "Keep a separate validation set",
          "paragraphs": [
            "Hold back records to check how the model responds to unseen examples. Here each case gets its own ID and every validation label appears in the set. JSON Lines stores one independently parseable JSON object per line."
          ]
        },
        {
          "heading": "Decide how to weigh long and short responses",
          "paragraphs": [
            "If one completion has two target tokens and another has twenty, a token-level average gives the longer completion ten times as many terms in the loss. Averaging the token losses separately for each completion, then averaging the two resulting numbers, gives the completions equal weight."
          ]
        }
      ],
      "example": {
        "setup": "Generate case 0 with status pending and case 1 with status resolved.",
        "steps": [
          "Write a user message with the case ID and status for each. Put open in the assistant target for pending and closed for resolved.",
          "Serialize each training example as one JSON line. Read it back to verify the same fields and values."
        ],
        "result": "The lab prints eight parsed training examples and validation IDs [8,9], representing both labels."
      },
      "lab": {
        "trace": "The function alternates cases using i % 2, the remainder after division by two. Assertions check the JSON Lines round-trip, disjoint IDs, and both expected labels in validation.",
        "debug": "If parsing fails, ensure each record occupies one line and use json.dumps rather than displaying the Python dictionary directly.",
        "challenge": "Move the split from 8 to 7 so validation starts at ID 7. Predict the printed result and check whether both validation labels remain present.",
        "extension": "Move the split to 9 instead. Identify the assertion that detects a validation set with only one label."
      },
      "takeaway": "Fine-tuning needs explicit target responses and a separate way to evaluate whether the model learned the intended behavior.",
      "check": "What would go wrong if some examples paired a pending case with the assistant label closed?"
    },
    {
      "goal": "Choose a held-out split that measures how a model performs on entirely new entities.",
      "sections": [
        {
          "heading": "Define what unseen means",
          "paragraphs": [
            "Held-out data is excluded from training and used for evaluation. If the intended deployment sees new customers, a test row for an already-known customer does not measure that goal. A group split keeps every row for a customer in the same split."
          ]
        },
        {
          "heading": "Compare what a lookup can memorize",
          "paragraphs": [
            "The toy model remembers one label per entity and defaults to 0 for any unseen entity. Repeated records let it succeed if IDs appear on both sides, even when it has no meaningful prediction rule for new IDs."
          ]
        },
        {
          "heading": "Account for uncertainty in test scores",
          "paragraphs": [
            "Ninety correct answers in 100 independent cases estimate accuracy at 0.90. A simple approximation for its standard error is the square root of 0.9 × 0.1 / 100, which is 0.03. A small score difference can be due to the sample, even with a clean split."
          ]
        }
      ],
      "example": {
        "setup": "Entities A, B, C, and D each have two records. Their labels are 0, 1, 0, and 1.",
        "steps": [
          "Train on the first row for each entity and test on the second. The lookup recognizes every ID and gets 100%.",
          "Put A and B in training and C and D in testing. The lookup defaults to 0 for both and gets half right."
        ],
        "result": "The lower result shows what this lookup does for unseen IDs. The higher one measures performance on repeats."
      },
      "lab": {
        "trace": "The script builds both splits and verifies that the group split shares no IDs. It checks scores of 1.0 and 0.5 for the two evaluations.",
        "debug": "If your group evaluation returns 1.0 after selecting C and D for test, print the training IDs before constructing the lookup.",
        "challenge": "Add a grouped split with train IDs A and C and test IDs B and D, keeping the original assertions. Predict the added score.",
        "extension": "Change the fallback from 0 to 1 and repeat that added split. Explain how the label mix affects the comparison."
      },
      "takeaway": "Choose held-out units that match what will be new at prediction time.",
      "check": "Why can two disjoint lists of rows still expose the same entity on both sides?"
    },
    {
      "goal": "Fit a small correction to a frozen base model and compare both versions using unseen cases.",
      "sections": [
        {
          "heading": "Define the base and the correction",
          "paragraphs": [
            "The base predicts the first coordinate of a pair. The adapter adds b times the second coordinate. This is a simple demonstration of changing one trainable quantity while freezing the original coefficients."
          ]
        },
        {
          "heading": "Measure the correction on held-out pairs",
          "paragraphs": [
            "One gradient step uses only training examples. Then evaluate the mean squared error for the unchanged base and the adapted model on separate pairs. This is the same split principle used in the held-out-set lesson."
          ]
        }
      ],
      "example": {
        "setup": "Base (1,0) predicts 0 and 3 on held-out inputs (0,2) and (3,−2). The targets are 4 and −1.",
        "steps": [
          "At b = 0, both base errors have magnitude 4, for mean squared error 16. On the training pairs, multiply each prediction error by its second coordinate. This gives (1 − 3) × 1 = −2 and (2 − 0) × (−1) = −2. Twice the average is −4, so subtracting 0.5 × (−4) sets b to 2.",
          "Apply b = 2 to each held-out case. Predictions become 0 + 2 × 2 = 4 and 3 + 2 × (−2) = −1."
        ],
        "result": "Held-out loss falls to zero on these two cases. The change came from one adapter value."
      },
      "lab": {
        "trace": "The code checks the gradient, updated b, and unchanged base. It then checks the held-out error before and after the update.",
        "debug": "If the base appears to improve before applying the adapter, inspect arguments to mse. Passing zero selects the base.",
        "challenge": "Change the learning rate from 0.5 to 0.25. Predict the new gain and held-out error before updating the assertions or printing the values before them.",
        "extension": "After the original assertions, print pred((3,0),0) and pred((3,0),b). Explain why adding the adapter gives the same prediction on this input."
      },
      "takeaway": "A held-out comparison tests whether a correction learned on training examples helps new ones.",
      "check": "Why can this adapter never change the prediction for an input whose second coordinate is zero?"
    }
  ],
  [
    {
      "goal": "Choose chunk boundaries that keep related words together and measure the extra indexing work caused by overlap.",
      "sections": [
        {
          "heading": "Turn a document into passages",
          "paragraphs": [
            "A retrieval system often stores smaller pieces called chunks, so a query can retrieve the passage that supports an answer. Chunk size sets the maximum number of words here. Overlap repeats the end of one chunk at the start of the next."
          ]
        },
        {
          "heading": "Track positions as half-open intervals",
          "paragraphs": [
            "A span from a to b includes a and ends just before b. To store a two-word phrase at positions 99 and 100, one chunk needs to begin no later than 99 and end at 101 or later."
          ]
        },
        {
          "heading": "Keep rules with their exceptions",
          "paragraphs": [
            "A rule saying all requests require approval may appear just before an exception for emergencies reported within an hour. A chunk containing only the rule can support an incomplete answer. Consider overlap or a boundary based on the document’s sections so both statements can be retrieved together."
          ]
        }
      ],
      "example": {
        "setup": "A 1,000-word document puts reset at index 99 and code at index 100.",
        "steps": [
          "With 100-word chunks and zero overlap, [0,100) contains reset, and [100,200) starts with code.",
          "With 20 words of overlap, starts are 0, 80, 160, and so on. The span [80,180) includes both words."
        ],
        "result": "Overlap preserves the phrase and raises total indexed words from 1,000 to 1,240. Longer 250-word chunks also capture it in this example."
      },
      "lab": {
        "trace": "The generator yields start, end, and the word slice. measure counts chunks, counts indexed words including repeats, and checks for a span covering the phrase. The assertion verifies all three coverage outcomes.",
        "debug": "If the first setting appears to contain both words, recall that Python slices exclude the end position.",
        "challenge": "Print measure(100,1). Predict whether sharing just the last word of each full chunk keeps this particular phrase together.",
        "extension": "Try measure(250,20) and compare its chunk count and total indexed words with measure(250,0)."
      },
      "takeaway": "Overlap can preserve evidence split by a boundary, while creating duplicated text to store and search.",
      "check": "Why can one word of overlap be enough for this phrase even though the lesson uses 20?"
    },
    {
      "goal": "Measure the tradeoff between checking fewer search candidates and recovering the exact nearest neighbors.",
      "sections": [
        {
          "heading": "Make a short list before scoring",
          "paragraphs": [
            "A vector index helps find near neighbors without scoring every stored vector. This toy index groups unit vectors into angle bins. It searches the query’s own bin and, optionally, nearby bins before applying the exact scoring rule to those candidates."
          ]
        },
        {
          "heading": "Use an exact search as reference",
          "paragraphs": [
            "Recall against the exact top ten is the number of those neighbors recovered divided by ten. More bins mean more candidate comparisons, and they can recover neighbors just across a boundary."
          ]
        },
        {
          "heading": "The first stage sets a recovery ceiling",
          "paragraphs": [
            "If the first stage returns 50 candidates containing only three of five relevant documents, a perfect reranker can recover at most those three. Measure what the index includes before tuning how the reranker orders the candidates."
          ]
        }
      ],
      "example": {
        "setup": "Place vectors at integer degrees around a circle and the query at 29.8°, close to a 30° boundary.",
        "steps": [
          "Search only the bin covering 0° through 29°. The 30 candidates contain five members of the exact top ten.",
          "Search the neighboring bins as well. This searches 90 candidates and includes all ten exact neighbors."
        ],
        "result": "Recall rises from 0.5 to 1.0 by checking 60 additional candidates, still fewer than the 360 in the exact search."
      },
      "lab": {
        "trace": "The program computes the exact set first, then compares it with candidates from each search radius. Modulo 12 wraps around the circle. The conditional assertion checks incomplete recall at radius zero and full recall at radius one.",
        "debug": "If vectors near 359° disappear for a query near 0°, inspect the modulo operation that wraps the bins.",
        "challenge": "Run with query angle 15° and update both occurrences of 29.8. Update the radius-zero assertion after predicting its recall.",
        "extension": "Add radius 2 and predict the candidate count. Compare the extra work and whether recall can rise beyond the radius-one result."
      },
      "takeaway": "An approximate index trades candidate work for the risk of missing a closer neighbor.",
      "check": "Why does locating a query near a boundary make the own-bin rule less reliable?"
    },
    {
      "goal": "Use document metadata to filter ineligible records before choosing the highest-scoring result.",
      "sections": [
        {
          "heading": "Separate a score from eligibility",
          "paragraphs": [
            "Metadata is information stored alongside a document, such as which customer account owns it and whether it is active. This lesson calls each account a tenant. An eligible result must belong to the requested tenant and be active."
          ]
        },
        {
          "heading": "Apply the filter before the result limit",
          "paragraphs": [
            "After omitting ineligible rows, sort the remainder by similarity and return up to k results. Choosing the overall top k first can leave too few results after filtering because an eligible row may have been dropped."
          ]
        },
        {
          "heading": "Review the current status of a result",
          "paragraphs": [
            "A policy marked active when it was added to the index can be withdrawn before the next index refresh. If the stale flag is trusted, the outdated passage can reach the answer. A stable ID lets the application check the current status before using that passage."
          ]
        }
      ],
      "example": {
        "setup": "The records are active b1 in B at 0.99, inactive a0 in A at 0.95, and active a1 in A at 0.8.",
        "steps": [
          "For tenant A, remove b1 because it belongs to B and remove a0 because it is inactive.",
          "Rank the remaining rows and select a1. For tenant B, b1 is the allowed result."
        ],
        "result": "A’s answer is a1 even though it has the smallest raw score. Eligibility decides what is allowed to compete."
      },
      "lab": {
        "trace": "The search function filters by tenant and active status, then sorts. The assertions cover a result for A, a result for B, and an empty list for C.",
        "debug": "If you get an empty result for A, check whether the code sliced to k before filtering. The first global result belongs to B.",
        "challenge": "Append an active record a2 for A with score 0.85 and try search(\"A\",2). Predict the order and adjust the single-result A assertion.",
        "extension": "Mark a2 inactive and see which A rows remain even when k is larger than the number of allowed rows."
      },
      "takeaway": "Metadata tells a retrieval system which results can compete for the top positions.",
      "check": "What would happen if you selected one result globally and then applied the tenant filter for A?"
    },
    {
      "goal": "Estimate vector storage and check whether a query encoder is compatible with an existing index.",
      "sections": [
        {
          "heading": "Count the coordinates",
          "paragraphs": [
            "Embedding dimension is the number of coordinates in a vector. Multiply the number of vectors by coordinates per vector and bytes per coordinate to estimate the space for the raw numbers. Index structures and metadata may take more space."
          ]
        },
        {
          "heading": "Check where the coordinates came from",
          "paragraphs": [
            "Embeddings get their meaning from the model that produces them. Two encoders can return the same number of coordinates and still place items in different spaces. The lab compares encoder name, version, dimension, and normalization in an exact compatibility check."
          ]
        },
        {
          "heading": "Reducing dimensions can remove a distinction",
          "paragraphs": [
            "Projecting (1,0) and (1,3) onto the first coordinate turns both into 1. A compression that removes information can change a search’s order. Evaluate retrieval quality after reducing dimensions, even when the storage savings are predictable."
          ]
        }
      ],
      "example": {
        "setup": "Store one million vectors at four bytes per coordinate. Compare 384 dimensions with 1,536 dimensions.",
        "steps": [
          "Multiply 1,000,000 × 384 × 4 to get 1.536 billion bytes, or 1.536 decimal GB.",
          "The second dimension is four times larger, so storage rises to 6.144 GB. Separately, compare two encoder descriptors with 384 coordinates but different names and versions."
        ],
        "result": "The larger dimension uses four times as much raw storage. The two 384-coordinate descriptors fail the compatibility check."
      },
      "lab": {
        "trace": "The assertions verify the storage ratio, rejection for different encoder descriptors, and acceptance when descriptors are identical.",
        "debug": "If storage is reported in decimal GB, divide by one billion. Dividing by a power of two gives a different unit.",
        "challenge": "Print size(10**6,384,2)/1e9. Predict how the byte count changes when each coordinate uses two bytes.",
        "extension": "Construct a descriptor matching old except for the normalization label. Predict the compatibility return before printing it."
      },
      "takeaway": "Vector size predicts raw storage, and model identity determines what a coordinate can mean.",
      "check": "Why would comparing 384-dimensional vectors from two separately trained encoders be questionable?"
    },
    {
      "goal": "Calculate recall and precision at a ranked cutoff and explain why they can disagree.",
      "sections": [
        {
          "heading": "Count relevant items in the top results",
          "paragraphs": [
            "A relevant item is one judged to satisfy the search task. The cutoff k says how many leading results to inspect. Recall@k divides distinct relevant results found by the total relevant items. Precision@k in this lab divides those hits by k."
          ]
        },
        {
          "heading": "Keep edge-case conventions visible",
          "paragraphs": [
            "A repeated result cannot help recover another relevant item. The function therefore counts distinct hits. It returns None for recall if no relevant items are known, since its recall denominator would be zero."
          ]
        },
        {
          "heading": "Recall misses differences in early ranks",
          "paragraphs": [
            "With relevant documents A and B, lists [A,X,B] and [X,A,B] both have recall@3 of 1. Their first useful result appears at different positions. Reciprocal rank captures the difference by giving the two lists scores of 1 and 0.5."
          ]
        }
      ],
      "example": {
        "setup": "The known relevant items are A, B, C, and D. The top five results are A, X, C, Y, and Z.",
        "steps": [
          "Intersect the top five with the relevant set. Only A and C count, giving two distinct hits.",
          "Divide by four relevant items for recall 0.5. Divide by five result slots for precision 0.4."
        ],
        "result": "The search found half of the known relevant items, and two fifths of the inspected slots contained a relevant item."
      },
      "lab": {
        "trace": "The function slices before intersecting sets. Assertions check the main result, duplicate handling, and an empty relevant set.",
        "debug": "If both metrics have the same denominator, check that recall uses the size of the relevant set and precision uses k.",
        "challenge": "Call evaluate with the same results and k = 3, keeping the original assertions. Predict both scores.",
        "extension": "Call evaluate([\"A\",\"C\"],truth,5) and explain how this lab counts the unfilled result slots."
      },
      "takeaway": "Recall measures coverage of known relevant items. Precision measures the concentration of relevant items within the cutoff.",
      "check": "What happens to recall if k increases and the new slots contain only irrelevant results?"
    },
    {
      "goal": "Trace query embedding, chunk scoring, and result ranking to explain how changing chunk size alters a search.",
      "sections": [
        {
          "heading": "Start with a local retrieval example",
          "paragraphs": [
            "Retrieval finds relevant material for a question. This script runs entirely in Python using the setup from week 1, with no database or credentials. It stands in for the same stages a database vector search would use. The toy embedding counts two word families, password or credential, and reset or restore."
          ]
        },
        {
          "heading": "Score passages then rank documents",
          "paragraphs": [
            "Embed the query and every passage and use cosine similarity from week 1 to compare them. Passages with zero vectors are skipped because they have no direction. The program sorts passages, then keeps the first appearance of each document’s name. A database implementation with pgvector can store chunk vectors with their document IDs and offsets. Use the exact result from this exercise as a reference for what the ranking should return."
          ]
        }
      ],
      "example": {
        "setup": "Search for password reset with query vector (1,1). There are two documents, billing and help.",
        "steps": [
          "With size 1, credential and restore occupy separate help passages. Billing’s restore and the help passages each score about 0.707. The sort breaks the tie by name so billing comes first.",
          "With size 2, help combines credential and restore into (1,1) and scores 1. Billing’s best passage still scores about 0.707."
        ],
        "result": "Help is the relevant document. Moving it to first place raises recall@1 from 0 to 1."
      },
      "lab": {
        "trace": "The function returns document names after chunk scoring and deduplication. The two assertions check the exact rank orders at sizes 1 and 2, and the output marks whether help appears first.",
        "debug": "If a divide by zero appears, print the words from that chunk and check whether the vocabulary matches any of them.",
        "challenge": "Add size 3 to the final loop. Predict which document wins and check its recall@1.",
        "extension": "Add a print of name, start, and similarity where each row is appended. Use it to explain the tied scores at size 1."
      },
      "takeaway": "Chunk boundaries affect which meanings are present in a vector and can therefore change the document ranking.",
      "check": "Why do size-1 passages lose the evidence that both word families occur in help?"
    }
  ],
  [
    {
      "goal": "Use BM25 to explain why a document with the exact incident code can outrank unrelated text.",
      "sections": [
        {
          "heading": "Start with exact terms",
          "paragraphs": [
            "Lexical search matches query terms such as the incident code E-17. BM25 assigns more weight to terms that appear in fewer documents. This part of the formula is called inverse document frequency, or IDF."
          ]
        },
        {
          "heading": "Weight each occurrence",
          "paragraphs": [
            "The parameter k controls saturation, or how quickly extra occurrences stop adding much to the score. The parameter b controls length adjustment. At b = 0, the score ignores document length. At b = 1, the adjustment uses the ratio of the document’s length to the average length."
          ]
        },
        {
          "heading": "Chunking changes length normalization",
          "paragraphs": [
            "One code match in a short troubleshooting entry can score higher than one in a long release history. The longer document has a larger BM25 denominator when length normalization is active. Changing document chunks can change that comparison and also changes average chunk length."
          ]
        }
      ],
      "example": {
        "setup": "Search the ten sample documents for E-17. Every document has two terms, and two documents contain the code.",
        "steps": [
          "Lowercase and split the titles. The count n of documents containing E-17 is 2 out of N = 10. The IDF is ln(1 + (10 − 2 + 0.5)/(2 + 0.5)), about 1.482.",
          "Every title is the average length, so the length adjustment is 1. With k = 1.2, a title with one occurrence gets a term weight of 1 × 2.2/(1 + 1.2) = 1 and a score of about 1.482.",
          "The two-occurrence title gets a term weight of 2 × 2.2/(2 + 1.2) = 1.375. Multiply by the unrounded IDF to get a score of about 2.037. The other eight have zero occurrences and score zero."
        ],
        "result": "The second title ranks first. Repeating the code raises the score by less than a factor of two."
      },
      "lab": {
        "trace": "The script computes IDF from the number of matching documents, then passes each word list to score. Its assertion checks both matching ranks and all eight zero scores.",
        "debug": "If every score is zero, check that the search term matches the lowercased form e-17 with the hyphen intact.",
        "challenge": "After the existing assertion, print score(\"e-17 filler filler filler\".split()). Predict whether the score is smaller than for the first title.",
        "extension": "Score a list with three copies of e-17 but hold b = 0 for both this and the two-copy case. Compare the next gain with the gain from one to two."
      },
      "takeaway": "BM25 values exact matches and adjusts for repetition, rarity, and document length.",
      "check": "Why can adding unrelated words lower the score even if the number of matching terms stays the same?"
    },
    {
      "goal": "Rank documents by vector direction and explain why exact word overlap is unnecessary.",
      "sections": [
        {
          "heading": "Put queries and documents in the same space",
          "paragraphs": [
            "Dense retrieval encodes queries and documents as numeric vectors so related meanings can be near each other. The toy exercise supplies two-coordinate vectors directly. A real encoder learns coordinates from data."
          ]
        },
        {
          "heading": "Compare direction with cosine",
          "paragraphs": [
            "Take the dot product and divide by both vector lengths. This emphasizes matching directions. A zero vector gives no direction to compare, and a positive scale factor alone leaves the score unchanged."
          ]
        },
        {
          "heading": "A cosine threshold needs evaluation",
          "paragraphs": [
            "A cosine score is a measure of alignment, so a value like 0.8 has no universal meaning as a probability. Use labeled query–document pairs from your own search task to see what evidence you lose and how many irrelevant results you accept at a proposed threshold."
          ]
        }
      ],
      "example": {
        "setup": "The query vector is (1,0). Candidate vectors are (3,1) for late response, (0,4) for bad password, and (1,1) for delay login.",
        "steps": [
          "For late response the dot product is 3 and the document length is √10, giving about 0.949.",
          "For bad password the dot product is zero. For delay login it is 1 and the length is √2, giving about 0.707."
        ],
        "result": "Late response ranks first because its vector is most aligned with the query."
      },
      "lab": {
        "trace": "The program constructs a dictionary of cosine scores. It asserts late response is highest and that doubling its vector preserves the score.",
        "debug": "If cosine raises empty direction, inspect both the query and the document for all-zero coordinates.",
        "challenge": "Score all three vectors with query (0,1) in a second dictionary. Predict which document will rank first.",
        "extension": "After the original assertions, print cosine((1,0),(5,1)) and compare it with scores for late response. Predict whether this candidate would move into first place."
      },
      "takeaway": "Dense ranking compares representations to find meanings that might be expressed with different words.",
      "check": "Why does (6,2) keep the same score as (3,1) for the original query?"
    },
    {
      "goal": "Combine two rankings so results found by both search methods can rise.",
      "sections": [
        {
          "heading": "Use complementary signs of relevance",
          "paragraphs": [
            "Lexical search is useful for exact terms such as IDs. Dense search can connect paraphrases. Hybrid search combines the candidates from both because each can retrieve relevant documents the other misses."
          ]
        },
        {
          "heading": "Add contributions from rank positions",
          "paragraphs": [
            "Reciprocal rank fusion gives a document a contribution of 1/(c + rank) from each ranking in which it appears, starting at rank 1. Using positions lets the method combine systems with different raw score scales."
          ]
        },
        {
          "heading": "Inspect the candidate union",
          "paragraphs": [
            "Suppose there are ten relevant documents. Lexical finds six, dense finds five, and they find three of those in common. The union has eight relevant documents. No reordering can recover either of the two absent documents."
          ]
        }
      ],
      "example": {
        "setup": "Fuse rankings A, B, C and D, B, A using c = 60.",
        "steps": [
          "A earns 1/61 + 1/63 because it is first and third. B earns 1/62 twice because it is second in both.",
          "D receives 1/61 only and C receives 1/63 only. A’s combined total is slightly larger than B’s."
        ],
        "result": "The order is A, B, D, C. Two contributions put B above D even though D is first in one ranking."
      },
      "lab": {
        "trace": "The function removes repeats within each ranking while preserving order. The checks verify ABC plus DBA and confirm that duplicating A in the first list changes nothing.",
        "debug": "If a repeat boosts a document, check that dict.fromkeys runs before assigning positions.",
        "challenge": "Print fuse(\"ABC\",\"DB\"). Predict the new leader when A appears in only one list.",
        "extension": "Call fuse(\"AB\",\"BA\") and identify the rule used to break the tied totals."
      },
      "takeaway": "Fusion combines evidence from rank order without assuming the search scores have the same units.",
      "check": "Why does D beat C when each appears in just one ranking?"
    },
    {
      "goal": "Measure when a second ranking stage can improve a result and when its candidate list makes that impossible.",
      "sections": [
        {
          "heading": "Separate retrieving from reranking",
          "paragraphs": [
            "First-stage retrieval produces a shortlist quickly. A reranker assigns a more detailed relevance score to each query–candidate pair and reorders only that shortlist. In this exercise the detailed scores are supplied directly."
          ]
        },
        {
          "heading": "Score the position of the relevant item",
          "paragraphs": [
            "Reciprocal rank is 1 divided by the rank of the first relevant result, using rank 1 for the top. If the relevant item is absent it gives zero. The score emphasizes improvements near the top of the list."
          ]
        },
        {
          "heading": "High scores can repeat the same evidence",
          "paragraphs": [
            "Overlapping passages can all contain one useful sentence. Filling the context with nearby copies leaves less room for other evidence. You can discount candidates that repeat an already selected result, while checking that distinct supporting details still reach the answer."
          ]
        }
      ],
      "example": {
        "setup": "The initial list is A through J, and J is the only relevant item. Its pair score is 0.95, higher than every other item.",
        "steps": [
          "In the initial list J is tenth, giving reciprocal rank 0.1. Reranking all ten moves it to rank one, giving 1.",
          "Reranking only A through E omits J. The reciprocal rank is zero regardless of how well those candidates are sorted."
        ],
        "result": "The reranker improves the result only when the first stage gives it J to score."
      },
      "lab": {
        "trace": "rerank(k) slices the initial list before sorting by pair score. The assertion compares the starting list, the full rerank, and a five-item rerank.",
        "debug": "If a five-item rerank includes J, check whether you sorted first and sliced afterward.",
        "challenge": "Print rr(rerank(9)), then print rr(rerank(10)). Predict the change across that boundary.",
        "extension": "Give another included candidate a pair score higher than J and recompute the full reciprocal rank before the old assertion."
      },
      "takeaway": "A reranker can improve positions within its shortlist. Coverage of that shortlist controls which documents it can recover.",
      "check": "Why can a weaker reranker with a larger shortlist beat a stronger reranker whose shortlist omits the relevant item?"
    },
    {
      "goal": "Build an answer from retrieved evidence and return an explicit unknown when the lookup has no supporting record.",
      "sections": [
        {
          "heading": "Retrieve before answering",
          "paragraphs": [
            "Retrieval-augmented generation, or RAG, supplies fetched material alongside a question so the answer can use that evidence. The local example looks up a timetable entry by route number and formats its departure time. The exact lookup and template stand in for search and generation."
          ]
        },
        {
          "heading": "Connect each answer to its source",
          "paragraphs": [
            "Each stored row has both a source label and a time. Including the source lets a reader compare the response with its evidence. When a route is missing, the program returns Unknown and avoids filling in a plausible time."
          ]
        },
        {
          "heading": "Distinguish retrieval errors from answer-writing errors",
          "paragraphs": [
            "Run the same question with ordinary retrieval and with a curated set of passages you know contains the answer. Keep the generator settings and grading fixed. Improvement with curated passages suggests checking candidates, passage order, and truncation. If the problem persists, inspect how the answer uses the context."
          ]
        }
      ],
      "example": {
        "setup": "Ask about routes 0 and 8. The table stores routes 0 through 7.",
        "steps": [
          "Route 0 retrieves table-0 and 07:00. Format the result as Leaves at 07:00 [table-0].",
          "Route 8 has no result. Return Unknown."
        ],
        "result": "The first answer is supported by a source. An answer about route 8 requires information outside this table."
      },
      "lab": {
        "trace": "The get call either returns a source and time or a missing value. The script tests the exact first answer and counts the two routes that return Unknown.",
        "debug": "If the lookup finds a route but prints the wrong field, check the unpacking order. The row stores the source first.",
        "challenge": "After the existing checks, print answer(7) and answer(8). Record the departure time and source for route 7 and the exact response for route 8.",
        "extension": "Add records[8] = (\"table-8\",\"15:00\") before building out and change the unknown-count assertion to expect one missing route. Run the code and print answer(8) to verify its time and source."
      },
      "takeaway": "A RAG answer depends on retrieved material. Missing evidence can be reported directly.",
      "check": "Why does a known route’s time pattern give insufficient evidence for a departure time on route 8?"
    },
    {
      "goal": "Compare exact-term, vector, and hybrid retrieval on cases where different signals matter.",
      "sections": [
        {
          "heading": "Choose cases that exercise both search methods",
          "paragraphs": [
            "The first query is an incident code, E17, which matches the wording of document A. The second query is declined, meaning something similar to document B’s payment refused. Each case has a known relevant document and supplied vector scores."
          ]
        },
        {
          "heading": "Evaluate the top-ranked item for each method",
          "paragraphs": [
            "Lexical scoring in this small example uses a BM25-style IDF term for matching documents. The dense scores are already supplied. Reciprocal rank fusion adds contributions from both ranked lists. Hits at rank one count when the first result is the expected document."
          ]
        }
      ],
      "example": {
        "setup": "Compare the E17 case and the declined case.",
        "steps": [
          "For E17, lexical finds A while dense ranks B first. A appears in both lists and wins the fused ranking.",
          "For declined, lexical finds no exact word. Dense ranks B first, and with no lexical contributions B also leads the fused ranking."
        ],
        "result": "The total top-one hits are one lexical, one dense, and two hybrid. The two cases illustrate why combining signals helps here."
      },
      "lab": {
        "trace": "The loop builds the two sorted lists and computes fused scores on all document IDs. It prints the fused winner for each query and asserts the three accumulated hit counts.",
        "debug": "If the dense method appears to find E17 correctly, inspect its input scores. For that case B has 0.9 and A has 0.8.",
        "challenge": "Print lex and vec for both cases before fusion. Predict which query produces an empty lexical list.",
        "extension": "Change the E17 dense score for A to 0.95 and update the hit-count assertion. Explain why dense now succeeds on both while hybrid’s total stays fixed."
      },
      "takeaway": "Hybrid retrieval can combine exact and semantic signals. Separate cases show where each one contributes.",
      "check": "Why can a result ranked second by the dense method still win the fused ranking for E17?"
    }
  ],
  [
    {
      "goal": "Break a comparison question into targeted lookups and calculate the difference using the returned records.",
      "sections": [
        {
          "heading": "Identify the parts of the question",
          "paragraphs": [
            "Query decomposition turns one question into simpler searches. A comparison between Acorn and Birch in June needs a lookup for each company and a subtraction. Keeping the same month in both subqueries ensures the values can be compared."
          ]
        },
        {
          "heading": "Combine evidence after checking each result",
          "paragraphs": [
            "The local lookup returns the first row whose company and month match. Each row includes a value and a source ID. Repeated rows for one company cannot supply the other company’s value. Check that both subqueries returned results before subtracting."
          ]
        },
        {
          "heading": "Some subqueries depend on earlier answers",
          "paragraphs": [
            "To find the supplier of the cheapest eligible pump, first determine which pumps are eligible and compare their prices consistently. Decide how to handle ties. Only then use the chosen product ID for the supplier search."
          ]
        }
      ],
      "example": {
        "setup": "Compare Acorn and Birch for June. Acorn appears twice at 700, and Birch appears once at 550.",
        "steps": [
          "Look up Acorn in June to get 700 from a1. Look up Birch in June to get 550 from b1.",
          "Subtract 550 from 700 and keep both source IDs with the result."
        ],
        "result": "Acorn’s value is higher by 150. The two references show where each side of the comparison came from."
      },
      "lab": {
        "trace": "Python next returns the first matching row or None. The assertion checks the 150 difference and checks that looking up Birch in May gives None.",
        "debug": "If one lookup returns None, inspect its company and month and check for an exact pair before indexing the result.",
        "challenge": "After the original run, append a May row to rows and print lookup(\"Birch\",\"May\"). Predict which value the June comparison still uses.",
        "extension": "Reorder the duplicate June rows for Acorn. Compare the new cited ID with the unchanged difference."
      },
      "takeaway": "A decomposed comparison needs evidence for each side and a common basis for combining the values.",
      "check": "Why would two Acorn rows be insufficient to answer an Acorn-versus-Birch question?"
    },
    {
      "goal": "Follow typed relationships through a graph to answer a question and retain evidence for each step.",
      "sections": [
        {
          "heading": "Store facts as relationships",
          "paragraphs": [
            "A graph stores entities as nodes and connections as edges. Each edge has a direction and a relationship type. GraphRAG uses such relationships to retrieve evidence for a question that can require several connected facts."
          ]
        },
        {
          "heading": "Follow the required path",
          "paragraphs": [
            "Start with the named entity and expand only edges of the requested relationship type. Then use the resulting entities as the starting points for the next relationship. Carry the source ID of every edge along with each path."
          ]
        },
        {
          "heading": "Match the starting points to the question",
          "paragraphs": [
            "A question about one depot’s supplier can use that depot’s local neighborhood. A question about recurring delays across the entire network needs broader coverage. Always starting from the busiest depot may hide patterns in other parts of the network."
          ]
        }
      ],
      "example": {
        "setup": "Ask for the city of Kite’s supplier. Kite has supplier Mill and customer Leaf.",
        "steps": [
          "Follow the supplier edge from Kite to Mill using p1. The customer edge does not match this step.",
          "From Mill follow the city edge to Kano using p2."
        ],
        "result": "Kano is the supplier’s city, supported by both p1 and p2. Lagos belongs to the different customer path."
      },
      "lab": {
        "trace": "The loop follows the relationship list [supplier, city] in order. It extends paths only along edges matching the relationship at each step. The assertion checks the destination and both source IDs in order.",
        "debug": "If a customer city appears, verify that both the current node and the relation match before extending a path.",
        "challenge": "Change supplier to customer in the loop’s relationship list. Update the expected path after predicting the city and its sources.",
        "extension": "Restore the original supplier and city relationship list and assertion. Add a second supplier with its own city and update the assertion to expect both paths."
      },
      "takeaway": "Graph retrieval can preserve the chain of relationships that supports an answer.",
      "check": "Why would citing only the Mill-to-Kano edge leave the answer incomplete?"
    },
    {
      "goal": "Improve passage matching by attaching existing document context such as a section title.",
      "sections": [
        {
          "heading": "Recognize what a passage leaves implicit",
          "paragraphs": [
            "A small chunk can contain a fact and omit the name of the service it describes. Contextual retrieval enriches the search text with information such as the section title. The original sentence can remain the quoted evidence."
          ]
        },
        {
          "heading": "Compare scores before and after enrichment",
          "paragraphs": [
            "This lab counts how many query words appear in each search string. Identical passages tie on their body text. Adding a genuine title lets relevant topic information contribute without guessing at missing details."
          ]
        },
        {
          "heading": "Retain qualifiers from the original source",
          "paragraphs": [
            "Under Proposed terms, the words Delivery within two days describe a proposal. Adding a prefix that calls the policy guaranteed changes the meaning. Preserve whether a passage is proposed or final, its applicable dates, and any exceptions in the source."
          ]
        }
      ],
      "example": {
        "setup": "Sales and returns both say Open on Fridays. The query contains returns and fridays.",
        "steps": [
          "Score both bodies alone. Each matches fridays, giving the pair [1,1].",
          "Prepend each section title. Sales still matches one word. Returns now matches both, giving [1,2]."
        ],
        "result": "The returns passage wins. Its body still says Open on Fridays, and the section title identifies what opens then."
      },
      "lab": {
        "trace": "The script calculates two score lists and selects the first highest enriched score. The assertions check both lists and confirm that returns is absent from the selected body.",
        "debug": "If the bodies receive different raw scores, check that you passed each body alone for raw and only added titles for enriched.",
        "challenge": "Change q to {\"sales\",\"fridays\"}. Predict the enriched scores, then update the assertion to expect enriched == [2,1] and check rows[i][0] == \"sales\". Both bodies are identical, so use the title to verify which row won.",
        "extension": "Restore the original returns query and assertion. Rename the returns section to returns desk and run the code again. Compare the score lists with the original run and explain which word in the new title still supplies the match."
      },
      "takeaway": "Authentic surrounding context can distinguish passages with identical wording.",
      "check": "Why does adding the returns title improve ranking without adding a new claim about opening days?"
    },
    {
      "goal": "Trace a retrieval loop that tries a more specific search when the first result omits the needed field.",
      "sections": [
        {
          "heading": "Identify what counts as sufficient",
          "paragraphs": [
            "Agentic RAG lets a workflow decide whether it has enough evidence or needs another search. This small program uses a fixed sequence of queries to demonstrate that decision. It needs opening hours. Finding a depot’s address still leaves the question unresolved."
          ]
        },
        {
          "heading": "Give the search a stopping point",
          "paragraphs": [
            "After each query, check whether the result contains the hours key. This example accepts any value stored under that key. The fixed list limits the number of attempts, and the loop returns unknown if no result supplies the key."
          ]
        },
        {
          "heading": "Weigh another search against its cost",
          "paragraphs": [
            "If another search costs one unit and resolving the request is worth five, a 30% chance of finding the missing field has expected net value 0.30 × 5 − 1 = 0.5. At 10%, the value is −0.5. This simplified rule needs comparable estimates of costs and outcomes."
          ]
        }
      ],
      "example": {
        "setup": "The first lookup, depot, returns street Elm. The second, depot opening time, returns hours 9–5.",
        "steps": [
          "Check the first record for hours. Because it contains only street, continue.",
          "Find hours in the second record and return it with the number of searches completed."
        ],
        "result": "The first run returns ('9–5',2). With an empty index, all three attempts run and the answer is unknown."
      },
      "lab": {
        "trace": "The get call uses an empty dictionary for missing query results. enumerate starts the count at one. Assertions check early success and the three-attempt fallback.",
        "debug": "If the attempt count reads one too small, check that enumerate starts at one because Python’s default zero counts the first attempt as zero.",
        "challenge": "Add hours to the record for depot and print the result before updating the existing assertion. Predict the new attempt count.",
        "extension": "Move the hours record to depot hours and verify that the last allowed attempt can still succeed."
      },
      "takeaway": "The search loop tests for specific evidence after every attempt and stops at success or the limit.",
      "check": "Why does finding street Elm fail the sufficiency check for an opening-hours question?"
    },
    {
      "goal": "Use stable entity IDs to join related facts when distinct entities share a display name.",
      "sections": [
        {
          "heading": "Keep labels separate from identity",
          "paragraphs": [
            "A knowledge graph stores entities and typed relationships. Two entities can both display the label North. Each has its own identifier so a program can tell them apart when following a path."
          ]
        },
        {
          "heading": "Join on the intermediate ID",
          "paragraphs": [
            "To find a room’s campus, first follow the room’s in edge to its unit. Then follow an at edge whose origin is that exact unit ID. Finally translate the campus ID into a name for display."
          ]
        },
        {
          "heading": "Put effective dates on changing relationships",
          "paragraphs": [
            "A staff member can work in one unit in March and another in April. If both assignments are stored without dates, a graph can return both for a March question. Give each edge a start and end date and check each edge on the queried date."
          ]
        }
      ],
      "example": {
        "setup": "Room R1 belongs to unit U1. U1 and U2 are both named North. U1 is at C1, Main, and U2 is at C2, Annex.",
        "steps": [
          "Use the register edge to get U1 from R1.",
          "Match U1 exactly with the first endpoint of the map edge, yielding C1. Display the name Main."
        ],
        "result": "The room is at Main. Matching on North instead could bring in the unrelated Annex campus."
      },
      "lab": {
        "trace": "The list comprehension joins the room and campus edges on matching unit IDs and preserves both sources. The assertion expects one result with Main and its source names.",
        "debug": "If the output has two campuses, check whether you compared labels instead of the original IDs.",
        "challenge": "Rename U1 in labels without changing its edges. Predict whether the campus result changes.",
        "extension": "Add room R2 at U2 and make the first filter select R2. Predict which campus and sources should appear before updating the assertion."
      },
      "takeaway": "Stable IDs let a graph follow the intended path even when display names are shared.",
      "check": "Why would treating every unit labeled North as the same entity produce a misleading answer?"
    },
    {
      "goal": "Compare one combined search with separate searches for each plan and show how coverage affects the answer.",
      "sections": [
        {
          "heading": "Measure which entities a search retrieves",
          "paragraphs": [
            "The task needs annual prices for plans A and B. A single ranked search can return two copies of A and omit B. Coverage counts distinct requested names found and divides by the number needed."
          ]
        },
        {
          "heading": "Retrieve each side of the comparison",
          "paragraphs": [
            "Run one query per plan and keep the first result for each. Once both prices are present, subtract them and cite both records. This combines the query-decomposition and evidence-preservation lessons."
          ]
        }
      ],
      "example": {
        "setup": "The store contains two A records with price 120 and one B record with price 96.",
        "steps": [
          "The combined query puts both names in its term set. Each row matches equally many terms, so the stable sort keeps the two A rows at the top. Coverage is 1/2.",
          "Search separately for A and for B. Each matching name gets a higher score in its subquery, so the returned prices are 120 and 96."
        ],
        "result": "Coverage rises to 1.0 and the difference is 24. The supporting records are s1 and s3."
      },
      "lab": {
        "trace": "The function sorts by query-word overlap and slices to k items. The assertion checks both coverage values and the price difference.",
        "debug": "If combined coverage incorrectly appears to be 1, inspect the distinct names represented in base. Two rows for A count as one covered name.",
        "challenge": "Change only base’s requested k from 2 to 3. Predict its coverage before adjusting the first assertion.",
        "extension": "Reorder the two A rows and compare the supporting source IDs for the split results. Explain why the arithmetic stays the same."
      },
      "takeaway": "For comparisons, count whether you found each required entity before using the retrieved numbers.",
      "check": "If a single search always returns more copies of A first, how do separate queries help recover evidence for B?"
    }
  ],
  [
    {
      "goal": "Label each answer claim by checking whether the provided evidence supports, contradicts, or leaves it unknown.",
      "sections": [
        {
          "heading": "Judge one claim at a time",
          "paragraphs": [
            "Faithfulness asks whether a generated statement follows from the evidence it was given. A claim can match the supplied fact, conflict with it, or concern something the facts do not address. This lesson evaluates those three possibilities separately."
          ]
        },
        {
          "heading": "Report what the labels tell you",
          "paragraphs": [
            "The supported fraction divides supported claims by all claims reviewed. Contradicted claims give a conflicting value, while unknown claims need more evidence. Keeping the labels helps explain why two answers can have the same supported fraction but different problems."
          ]
        },
        {
          "heading": "Split a sentence with multiple claims",
          "paragraphs": [
            "A record says subscriptions rose from 100 to 110. The answer says they rose 10% after a promotion. The numbers support the percentage, while after a promotion is a separate claim that needs evidence of the event and its timing."
          ]
        }
      ],
      "example": {
        "setup": "The source says the office opens at 9 and closes at 17. The answer says it opens at 9, closes at 18, and has free parking.",
        "steps": [
          "Compare the two hour claims with their values. Opens at 9 is supported and closes at 18 is contradicted.",
          "Look for a parking fact. The source has none, so label free parking unknown."
        ],
        "result": "One of the three claims is supported, so the supported fraction is about 0.333."
      },
      "lab": {
        "trace": "The label function checks the key before comparing values. The assertion verifies the exact status for each of the three claims.",
        "debug": "If the parking claim returns contradicted, inspect whether your function distinguishes a missing key from a present but conflicting value.",
        "challenge": "Change the closing claim from 18 to 17. Predict the new labels and adjust the assertion.",
        "extension": "Add a parking fact saying parking costs money. Keep the original free-parking claim and predict how its status changes."
      },
      "takeaway": "Faithfulness depends on checking each claim against the available evidence.",
      "check": "What additional evidence would let you distinguish whether free parking is supported or contradicted?"
    },
    {
      "goal": "Write a grounded response when all requested fields have evidence and state which field is missing otherwise.",
      "sections": [
        {
          "heading": "List what the question requires",
          "paragraphs": [
            "Groundedness means the response is anchored to available sources. A venue question can ask for several different facts. First identify each requested field, then run a separate evidence check for each one."
          ]
        },
        {
          "heading": "Choose a policy for incomplete answers",
          "paragraphs": [
            "This lab returns the requested values only when all fields exist. If any is missing, it names what is unknown. This makes the uncertainty visible and avoids silently filling gaps with guesses."
          ]
        },
        {
          "heading": "Check evidence for each part of a practical request",
          "paragraphs": [
            "Evidence that a branch opens Saturday supports a claim about hours. A question about accepting a document that day also needs evidence of the particular service and its weekend availability. Listing those needs separately makes missing support visible."
          ]
        }
      ],
      "example": {
        "setup": "The event source lists hall Orchid and date 6 June. Ask for hall and date, then for hall and cost.",
        "steps": [
          "Both fields in the first request are present, so join their values to give Orchid, 6 June.",
          "The second request includes cost, which has no source value. Return Unknown: cost."
        ],
        "result": "The response identifies the information gap even though part of the requested answer was available."
      },
      "lab": {
        "trace": "The code builds a list of missing fields by checking for None. It creates one complete answer and three incomplete ones. The assertion checks that exactly three begin with Unknown.",
        "debug": "If a known falsey value such as 0 is marked missing, check whether you tested the value’s truth instead of testing for None.",
        "challenge": "Add source[\"cost\"] = 0 before building answers and adjust the unknown-count check. Predict the reply that now includes the zero.",
        "extension": "Request both parking and capacity together. Predict the order of the missing names from the order of the request."
      },
      "takeaway": "Grounded answers require evidence for the fields they report. An explicit unknown points to the gap.",
      "check": "If the source names the hall without listing parking, why can the program report the hall but cannot infer parking availability?"
    },
    {
      "goal": "Check whether each citation supports its claim and measure how many claims have valid citations.",
      "sections": [
        {
          "heading": "Check source identity and content",
          "paragraphs": [
            "A citation gives a reference to evidence. The toy policy requires the current version v2 and an exact match between the stored fact and the claim. A real evaluator could review whether a passage entails the claim even when wording differs."
          ]
        },
        {
          "heading": "Track validity and coverage separately",
          "paragraphs": [
            "The first ratio counts valid citations among references supplied. The second counts claims with valid citations among all claims. An omitted citation lowers coverage, while a stale or mismatched citation lowers both measures."
          ]
        },
        {
          "heading": "A citation may support only part of a sentence",
          "paragraphs": [
            "A page listing a setup fee of 20 provides no renewal fee. In a sentence stating the setup fee is 20 and the renewal fee is 10, attach it only to the first claim. Evaluate each quantity against its own evidence."
          ]
        }
      ],
      "example": {
        "setup": "The answer makes four claims and gives three references. The fee and limit citations are correct, the hours reference points to v1, and desk has no citation.",
        "steps": [
          "Verify the version and fact for each supplied citation. The fee and limit pass. Hours fails the version rule.",
          "Divide two valid citations by three supplied references, then by four claims."
        ],
        "result": "The displayed ratios are about 0.667 and 0.5. A reference for half the claims checks out under the current-version rule."
      },
      "lab": {
        "trace": "The valid function checks the prefix and then matches the fact by reference. Assertions check two valid citations plus rejection of a missing ID and a wrong v2 passage.",
        "debug": "If v1:c passes, check whether you compared the claim alone and skipped the source-version rule.",
        "challenge": "Add a v2 fact for hours and update its reference. Predict both ratios and update the assertion.",
        "extension": "Add a citation for desk that points to the fee passage. Predict which ratio changes and why."
      },
      "takeaway": "Check both whether citations support the claims they accompany and whether all claims have useful citations.",
      "check": "How can citation validity rise when you remove a bad citation while the share of claims with valid citations stays fixed?"
    },
    {
      "goal": "Trace how a search checks tenant membership before ranking records or returning a cached answer.",
      "sections": [
        {
          "heading": "Authorize the requested tenant first",
          "paragraphs": [
            "A tenant is a customer account with its own data. Tenant isolation requires the current caller to belong to the requested account. In this lesson, the search checks the user-to-tenant mapping before looking in the cache or selecting any rows."
          ]
        },
        {
          "heading": "Scope both storage and reuse",
          "paragraphs": [
            "The search filters rows to the authorized tenant and ranks within that pool. The cache key includes tenant, user, an illustrative version marker, and the query. The toy version marker is fixed at 1."
          ]
        },
        {
          "heading": "Recheck access when permissions change",
          "paragraphs": [
            "A staff member could read accounts A and B on Monday and lose access to B on Tuesday. An old cached answer might summarize both. The cache policy has to account for current permissions, for example through a changed authorization version checked before reuse."
          ]
        }
      ],
      "example": {
        "setup": "Ada belongs to A and Ben to B. The same query is used for both. A stores alpha and B stores beta.",
        "steps": [
          "After confirming Ada is in A, rank only A’s rows and cache alpha using A’s scoped key. The equivalent authorized request in B returns beta.",
          "Ask for B from Ada’s identity. Membership fails before any cache lookup, even though Ben’s reply exists in the cache."
        ],
        "result": "The program prints Denied and the cache still has its two authorized entries."
      },
      "lab": {
        "trace": "The assertions check both authorized results. The try/except block checks that Ada cannot read B after B has already been cached.",
        "debug": "If a forbidden request changes the cache, confirm that the membership check runs before computing or retrieving its key.",
        "challenge": "Add search(\"unlisted\",\"A\",q) inside a new try/except block after the checks. Predict the result and whether the cache grows.",
        "extension": "Repeat Ada’s authorized request and confirm that it reuses the existing entry. Explain which parts of the key identify that entry."
      },
      "takeaway": "Scope records and cached replies to the current authorized request.",
      "check": "Why should membership be checked even when the requested data might already be cached?"
    },
    {
      "goal": "Calculate mean recall at five and mean reciprocal rank across labeled search queries.",
      "sections": [
        {
          "heading": "Decide what success means for each query",
          "paragraphs": [
            "A retrieval benchmark pairs queries with known relevant documents. Recall at five counts how many relevant documents appear in the first five slots divided by the number known relevant. Reciprocal rank is the inverse of the first relevant result’s position, or zero when there is no hit."
          ]
        },
        {
          "heading": "Average across the benchmark",
          "paragraphs": [
            "Each query contributes one value per metric. Recall measures coverage within five results. Reciprocal rank measures how soon a user sees a relevant document. The two values can agree in an aggregate even when they measure different things."
          ]
        },
        {
          "heading": "Find changes hidden by an average",
          "paragraphs": [
            "The mean can stay the same if one query moves from second to first and another moves from first to second. Their reciprocal ranks change by +0.5 and −0.5. Count improved, tied, and worsened queries to see where a release changes the experience."
          ]
        }
      ],
      "example": {
        "setup": "Twenty queries each have two relevant documents. Ten return both first. The other ten return one relevant document in position two.",
        "steps": [
          "For the first ten, both metrics are 1. For the other ten, recall is 1/2 and reciprocal rank is 1/2.",
          "Average ten values of 1 and ten of 0.5 to get 0.75 for each metric."
        ],
        "result": "The matching averages summarize different ranking properties. A new ranking can change one without changing the other."
      },
      "lab": {
        "trace": "The function computes metrics for one ranking. zip groups the metric values by type before mean averages the twenty results. The assertion also checks zero scores for a no-hit query.",
        "debug": "If a relevant document at position two gives reciprocal rank 1, confirm that enumerate starts at one.",
        "challenge": "Print evaluate({\"a\",\"b\"},[\"a\",\"x\",\"y\"]) after the assertions. Predict the two different metric values.",
        "extension": "Replace \"other\" with b for the last ten queries and update the average assertion. Compare how both metrics move."
      },
      "takeaway": "Use labeled queries and more than one metric to see both how much evidence appears and how early it comes.",
      "check": "What scores would a query get if its two relevant documents appear only in positions six and seven?"
    },
    {
      "goal": "Evaluate evidence only inside the requester’s allowed tenant and report separately whether the citation supports the fee.",
      "sections": [
        {
          "heading": "Establish access before looking up evidence",
          "paragraphs": [
            "This lab stores sample fees under pairs of tenant and document ID. The same ID 7 exists in two tenants. A reference includes its owner, and the evaluator first checks that the caller’s tenant can use that owner’s record."
          ]
        },
        {
          "heading": "Grade the claim after authorization",
          "paragraphs": [
            "An allowed lookup can be missing, match the fee, or disagree with it. The lab computes a supported fraction for the three in-scope cases and reports the denied case separately. This exercises both citation checking and tenant isolation."
          ]
        }
      ],
      "example": {
        "setup": "The store has A’s document 7 at fee 42 and B’s document 7 at fee 99.",
        "steps": [
          "Check A’s own document and fee 42. It matches. Check B’s own document with fee 42. B’s actual fee is 99, so the citation does not support that claim.",
          "Try an in-scope document 8 for A and find no record. Then try accessing B’s document from A and deny the request before reading a fee."
        ],
        "result": "One of the three in-scope claims is supported, giving 0.333. The cross-tenant case is denied even though fee 99 matches B’s record."
      },
      "lab": {
        "trace": "The grade function returns one status per test. The assertion verifies support, mismatch, missing record, and denial in order.",
        "debug": "If the cross-tenant test reports supported, confirm that the scope comparison precedes any lookup in store.",
        "challenge": "Append a valid B-to-B test for fee 99, keeping the existing four cases. Print its status separately and predict why it differs from the A-to-B case.",
        "extension": "Recompute the supported fraction over all authorized test cases after adding the new one. Keep denials separate."
      },
      "takeaway": "A citation needs accessible evidence and a matching claim. The order of the checks prevents unauthorized evidence from influencing the result.",
      "check": "Why is an accurate claim about B’s fee still denied when the request is scoped to A?"
    }
  ]
];
