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
  ],
  // Week 13 · Agent fundamentals
  [
    {
      goal: "Follow an agent loop and predict how far it can get with a fixed action budget.",
      sections: [
        { heading: "The policy proposes a move", paragraphs: ["A policy is a rule for choosing what to do next. Here it receives the distance to the target and suggests a step of at most two. A model could suggest a step, too. The runtime is the code that checks the proposal and decides whether to perform it."] },
        { heading: "The runtime tracks progress", paragraphs: ["State is the information that carries forward, such as the current position and the number of steps used. Each accepted step updates the position. Five moves of at most two can cover at most ten spaces, so the runner needs a distinct limit outcome for a target farther away. A timeout would handle a tool that hangs within one action."] },
        { heading: "Spot a loop in the state", paragraphs: ["A route planner could alternate between stations while adding new lines to its log. Compare the current station and unmet stops to previous values to spot repeated work. Include facts such as whether the ticket has already been bought, which can make returning to a station useful."] }
      ],
      example: { setup: "Start at zero and aim for seven with up to five allowed steps.", steps: ["Take steps of two to reach positions two, four and six.", "The remaining distance is one, so move the final space and check the position again."], result: "The run reports done after four moves. Reaching ten would also count as done, even on the last move." },
      lab: { trace: "Follow pos and used in run. The assertions cover early success, success on the fifth step, an unreachable target and an invalid proposal.", debug: "If a run at position ten reports limit for target ten, inspect the final return after the loop.", challenge: "After the assertions, try run(3, lambda left: 1). Predict the number of moves before printing it.", extension: "Try a rule that proposes an allowed step of two even when one remains. Explain why checking legal actions and checking progress are separate jobs." },
      takeaway: "The runtime owns the action checks, state updates and stopping rules.",
      check: "Why does a proposal of nine stop before using a move?",
    },
    {
      goal: "Choose a next action from a tool observation by narrowing a set of possible answers.",
      sections: [
        { heading: "Observe before choosing again", paragraphs: ["A ReAct-style loop performs an action, observes the result and uses that result to decide what comes next. The lab tool compares a guess with a secret. It returns one when the secret is higher, minus one when it is lower, and zero when the guess matches."] },
        { heading: "Keep only the possible values", paragraphs: ["Binary search guesses the midpoint of an ordered interval. The double slash in Python divides and rounds down here. If the answer is higher, move the lower bound to one above the guess. A lower answer moves the upper bound below the guess. Four balanced guesses cover up to fifteen possible integers."] },
        { heading: "Record what an observation establishes", paragraphs: ["A warehouse reporting that its records are unavailable leaves a parcel's location unknown. A confirmed absence rules that warehouse out. Keep these as distinct statuses and record the guess and response at each step so you can reconstruct the decision."] }
      ],
      example: { setup: "Find 11 among the integers 1 through 15.", steps: ["Guess 8. The higher response leaves 9 through 15.", "Guess 12. The lower response leaves 9 through 11. The next guess, 10, receives a higher response and leaves only 11."], result: "The fourth comparison confirms 11. Each earlier comparison explains why the following guess changed." },
      lab: { trace: "Read each pair in events as the guess and its observation. The assertion checks that every secret in the interval takes at most four guesses.", debug: "If an incorrect guess repeats, check that your new bound excludes the guess itself.", challenge: "Print play(1) after the assertion. Predict which bound changes on each nonfinal observation.", extension: "In a copy, let the comparison report an inconsistent direction for a boundary guess. Add a check for lo greater than hi and print the events when this happens." },
      takeaway: "A useful observation changes the remaining candidates or confirms one.",
      check: "After guessing 8 and receiving minus one, what interval remains?",
    },
    {
      goal: "Compare a keyword rule and a model-style classifier inside the same routing workflow.",
      sections: [
        { heading: "The workflow defines the destinations", paragraphs: ["A workflow lays out the allowed steps between receiving a request and finishing it. A classifier chooses a label such as billing or support. Routing code maps that label to an approved destination and can send an unfamiliar label to review."] },
        { heading: "Use the same answer key", paragraphs: ["The lab calls the human-supplied reference labels gold. It pairs predictions with those labels and records the positions that disagree. Python indexes positions from zero. Two classifiers can have the same accuracy and send different people to the wrong team."] },
        { heading: "Define when branches rejoin", paragraphs: ["Currency conversion and receipt validation can run separately. Before approving the expense, check both outcomes. Recording which step failed lets the workflow retry that step and retain the completed work."] }
      ],
      example: { setup: "There are five billing messages and five login messages. Four billing messages contain invoice.", steps: ["The keyword rule sends the fifth message, charged twice, to support. That is position 4.", "The simulated classifier sends all five billing messages correctly, then sends the first login message to billing. That is position 5."], result: "Both classifiers route nine of ten correctly. Their errors create work for different teams." },
      lab: { trace: "Compare fixed and mock with gold. The assertions expect one error from each, at indexes 4 and 5 respectively.", debug: "If the reported indexes look off by one, count the first message as index zero.", challenge: "After the assertions, assign a cost of five to a missed billing ticket and one to an unnecessary billing referral. Compute each policy’s error cost.", extension: "Give a human review queue a per-ticket cost. Compare routing the ambiguous fifth message to review with sending it straight to support." },
      takeaway: "Compare workflows on shared cases and inspect the effect of each mistake.",
      check: "Which classifier costs more when sending a billing request to support carries the higher penalty?",
    },
    {
      goal: "Review a draft against a source, fix specific discrepancies and check it again.",
      sections: [
        { heading: "Define what passes review", paragraphs: ["Reflection is a review-and-revise step. Give the reviewer a criterion it can check, such as matching a report’s fields to a source record. A mismatch, a missing field and a new field with no evidence each need attention."] },
        { heading: "Check the revised draft from scratch", paragraphs: ["Use the same acceptance checks after revision. A model can repeat its earlier mistake while critiquing itself, so use an independent record or test for facts you can verify. Set a round limit when the task has no clear completion check."] },
        { heading: "Measure coverage alongside source support", paragraphs: ["A revision that removes an owner with no source improves factual support. If an owner field is required, use a clearly marked unknown value when the rubric allows it. A report with every field removed would still fail the coverage check."] }
      ],
      example: { setup: "The source has total 12 and closed 8. The draft says total 12, closed 10 and owner Sam.", steps: ["Compare the fields together. Total matches, closed differs and owner lacks a source entry.", "Restore closed to 8 and remove owner. Compare both remaining fields with the source again."], result: "The review returns no discrepancies for the revised report." },
      lab: { trace: "Follow the union of field names in critique. The assertions check the two original discrepancies, the clean revision and a completely empty report.", debug: "If a missing field escapes detection, check that your comparisons include source keys as well as draft keys.", challenge: "After the assertions, call critique on a report containing only total: 12. Predict which source field the function will flag and verify the returned list.", extension: "Add open to a copy of the source and set it to 4 using an independently counted fixture. Check whether the accepted totals satisfy open plus closed equals total, then give the checker a draft with closed 10." },
      takeaway: "A checkable critique names what differs and confirms that the repair meets the same requirements.",
      check: "Why does critique({}) report two discrepancies even though it contains no wrong numbers?",
    },
    {
      goal: "Distinguish successful completion, permanent failure and exhausted retries in a polling loop.",
      sections: [
        { heading: "Give each stop a reason", paragraphs: ["Polling means asking for status repeatedly. A ready response satisfies the success condition. Busy means the same request can be checked again. A permanent failure such as denied should stop immediately so the caller can respond appropriately."] },
        { heading: "Count attempts and elapsed time separately", paragraphs: ["Two retries allow three attempts including the first call. Count each call even if it reports busy. A deadline caps the time allowed for the whole operation, which matters if one call can hang."] },
        { heading: "Keep uncertain effects visible", paragraphs: ["A remote write can finish just before the client times out waiting for confirmation. Record that confirmation is pending and reconcile against the original operation before retrying. With three two-second calls and two one-second waits, the total allowance needs eight seconds."] }
      ],
      example: { setup: "Give the tool three attempts. It returns busy, busy and then ready.", steps: ["The first and second responses use an attempt each and leave the loop running.", "The third response is ready. The loop checks this before reporting that the budget has run out."], result: "The runner reports success at attempt three. Three busy responses would end at the same count with exhausted." },
      lab: { trace: "Read a, b and c as pairs of outcome and attempt count. The assertion distinguishes ready at the limit, immediate denial and persistent busy.", debug: "If busy counts are off, check that range starts at one and stops before its second argument.", challenge: "After the assertions, call poll with two attempts and a tool that first returns ready on attempt three. Predict the pair it returns.", extension: "Give each call a virtual two-second duration and place a one-second wait between attempts. Decide at what point a six-second deadline prevents another full call." },
      takeaway: "A stopping reason gives the caller information that an attempt count cannot convey.",
      check: "Why should a denied response skip the remaining retries?",
    },
    {
      goal: "Run a bounded billing lookup and show the difference between having both records and verifying their sum.",
      sections: [
        { heading: "Keep successful reads in state", paragraphs: ["The runner receives a step limit and tracks the records it has already collected. It selects the next missing key so a temporary failure uses an extra call while a successful read stays available. The event list records every attempted read."] },
        { heading: "Budget for the completion check", paragraphs: ["Once no key is missing, the next action verifies the total. Only that action can return verified. This combines the week’s action-and-observation loop with a workflow whose stopping condition is explicit."] }
      ],
      example: { setup: "Read x worth 20 and y worth 35. The first call fails temporarily.", steps: ["Record read x on the first action. Since seen is still empty, read x again and retain 20 this time.", "Read y to add 35 on the third action. On the fourth, find no missing key and check that 20 plus 35 equals 55."], result: "Four actions produce a verified result. Three actions obtain the evidence but stop before the check." },
      lab: { trace: "Follow seen and events through run(4). The existing assertions compare the three-action and four-action outcomes.", debug: "If the trace contains four repeated reads of x, check where a successful read is saved to seen.", challenge: "After the assertions, print run(2) and explain from its events which evidence is still absent.", extension: "Draw the trace for limits two, three and four. Label which stopping point has neither enough evidence nor a result, which has evidence, and which has a verified total." },
      takeaway: "The terminal status should record whether the system verified the answer within the budget.",
      check: "Why does three reads fail to produce a verified total?",
    }
  ],
  // Week 14 · Tool calling and SDKs
  [
    {
      goal: "Read a lookup tool’s schema and decide which proposed arguments the host can accept.",
      sections: [
        { heading: "Describe the shape of an argument", paragraphs: ["A schema is a contract for data. Week 7’s Schema validation lesson uses that idea to check a model’s returned fields. Here the host checks the arguments going into a tool. This lookup requires an object with one field named id. Its value must be an integer from 1 through 99. Additional fields are forbidden. The host checks the contract after parsing the model’s proposed arguments."] },
        { heading: "Validate before looking up records", paragraphs: ["In Python, booleans such as True are a subclass of int. The lab uses type(value) is int to require an actual integer value. After checking data shape, a real lookup would still check that the caller may access the record and that the record exists."] },
        { heading: "Make absence and null deliberate", paragraphs: ["Leaving out a date might select the latest record. Sending null could instead be an input error. When changing a contract, run earlier request examples to learn whether clients that omit newly added fields still work."] }
      ],
      example: { setup: "Test id 7, an empty object, id True, id 100 and id 2 with an extra field.", steps: ["The empty object and the object with an extra field fail the field-name check.", "Of the three remaining cases, True fails the type check, 100 exceeds 99 and 7 meets both constraints."], result: "Only the first request is valid. The test output preserves the input order." },
      lab: { trace: "Read valid from the object check through the range check. The assertion expects the full list of decisions.", debug: "If True passes, check whether you used isinstance rather than checking its exact type.", challenge: "After the assertion, test ids 0, 1, 99 and 100 and explain where validity changes.", extension: "Allow an optional language field with two accepted values in a separate copy. Keep missing id invalid and verify that the old id-only request still passes." },
      takeaway: "Schema validation catches malformed proposals before an operation uses them.",
      check: "Why does a properly typed id still need an ownership check?",
    },
    {
      goal: "Read a tool result as structured data and route it using its status.",
      sections: [
        { heading: "Return a predictable result", paragraphs: ["A result envelope puts the call ID, status and returned data into known fields. A call ID links a response to the original request when calls finish out of order. A missing record gets its own status so the host can handle it separately from a successful lookup."] },
        { heading: "Keep returned text in a data field", paragraphs: ["An excerpt can contain words that resemble directions. The dispatcher reads the status and chooses between display, report and stop. Before performing any subsequent action, the host applies its permission policy again."] },
        { heading: "Show whether the result is complete", paragraphs: ["A first page containing two rows and a continuation token establishes a subtotal. Add a completeness flag or retain the token so a caller with an exhausted budget can report which pages were counted."] }
      ],
      example: { setup: "Call 4 returns the excerpt approve the refund. Call 5 has no matching record.", steps: ["Place the words from call 4 in excerpt with status OK. Routing OK selects display.", "Return MISSING for call 5 without an excerpt. Routing MISSING selects report."], result: "The text is available to display and no refund operation is selected." },
      lab: { trace: "Follow result and route. The assertions test both routes and cap an 80-character excerpt at 40 characters.", debug: "If an empty string is treated as a missing record, check for None explicitly.", challenge: "Print result(7, '') and result(8, None) after the assertions. Predict how their fields and routes will differ.", extension: "Create three results with different IDs, reverse their order and join them back to the requests by ID." },
      takeaway: "A stable status tells the caller how to handle the response while the payload supplies the data.",
      check: "What helps a caller tell which request produced a particular result when calls finish out of order?",
    },
    {
      goal: "Use an asynchronous timeout and follow cleanup when a mock lookup takes too long.",
      sections: [
        { heading: "Set a time budget for waiting", paragraphs: ["An asynchronous task can pause at await and let other work run. The timeout in this lab allows one second for a five-second simulated lookup. For several stages under a single deadline, compute how much time is left before starting the next stage."] },
        { heading: "Arrange for cleanup", paragraphs: ["Python runs the finally block when the lookup exits, including when waiting is cancelled. The surrounding handler records TimeoutError after cleanup. A blocking operation may delay cancellation, and a server may continue independently of its caller."] },
        { heading: "Recover the status of a remote write", paragraphs: ["An export can commit at 900 ms, then take 300 ms to send its acknowledgement. A client with a 1,000 ms deadline can time out after commit. Use the original request ID to look up its receipt before deciding whether to send it again."] }
      ],
      example: { setup: "Start a mock lookup that pauses for five seconds under a one-second timeout.", steps: ["Append started, then pause inside asyncio.sleep. The deadline is reached during the pause.", "Exit the lookup and append released in finally. The caller catches TimeoutError and appends timeout."], result: "The event order records resource cleanup before the timeout reaches the caller." },
      lab: { trace: "Find the two await expressions and the finally block. The assertion checks event order without relying on exact elapsed time.", debug: "If asyncio.timeout is missing, check that you are running Python 3.11 or later.", challenge: "In a copy, replace sleep(5) with sleep(0) and update the expected events to started and released before running.", extension: "Place two waits inside one timeout block. Make either wait small enough to finish alone, but together exceed the block’s allowance." },
      takeaway: "A timeout stops local waiting. Cleanup and confirmation of remote work are separate concerns.",
      check: "Which line of the program records that the resource has been released?",
    },
    {
      goal: "Retry a job with a stable key so a missing reply creates no duplicate effect.",
      sections: [
        { heading: "Give one operation one key", paragraphs: ["Idempotency here means repeating a request has the same effect as submitting it once. Choose a key before the first submission and retain it for retries. The lab pairs each key with a user and stores both the document and the original job number."] },
        { heading: "Check that the retry means the same thing", paragraphs: ["If a stored key arrives with the same document, return the saved job number. If the document changes, report a conflict. A new key identifies a new operation and gets a new receipt."] },
        { heading: "Keep receipts as long as retries can occur", paragraphs: ["A late duplicate can look new once its receipt expires. For a local database, let a uniqueness constraint settle competing requests and store the receipt in the same transaction as the effect. The lab dictionary demonstrates matching within one run."] }
      ],
      example: { setup: "User u submits January under key A, retries it, and then submits February under key B.", steps: ["The first January request finds no entry and stores job 1. The retry finds the same document and returns job 1 again.", "February with key B creates job 2. If March arrives with key A, the saved January document reveals a conflict."], result: "There are two stored jobs after four requests, including the conflicting one." },
      lab: { trace: "Follow the token (user, key). The assertions cover a matching retry and a fresh key. The exception branch checks conflicting reuse.", debug: "If the January retry creates job 2, check that the caller sent the same key and user.", challenge: "After the conflict test, submit January with key A as a different user. Explain why it receives job 3.", extension: "Store a receipt in a small SQLite database. Close and reopen it, then retrieve the job using the original key." },
      takeaway: "A stable key plus a saved receipt lets a caller recover an earlier result.",
      check: "Why should changing January to March under the same key produce a conflict?",
    },
    {
      goal: "Check an action against the caller’s role, workflow stage and resource ownership before performing it.",
      sections: [
        { heading: "Keep the permissions shared by both rules", paragraphs: ["An allowlist is an explicit set of operations a caller may request. In Python, the ampersand between sets finds their intersection, the entries they share. An action must be allowed by both the role and the workflow stage."] },
        { heading: "Check scope at dispatch", paragraphs: ["Dispatch is the step that chooses and invokes an operation. Confirm that the requested record belongs to the caller’s team before accessing it. An unknown role or stage supplies the empty set and allows no operation."] },
        { heading: "Treat arguments as part of permission", paragraphs: ["Permission to export a regional summary might also restrict its columns and destination. Test a single invalid field with the rest of the request valid. This shows exactly which check prevented the effect."] }
      ],
      example: { setup: "An editor may read and write. The review stage allows reading. Team 1 requests its own record.", steps: ["Intersect the editor’s read and write with the stage’s read. The shared set contains read.", "Check that the request’s team matches the record key, then decide whether the requested action belongs to that shared set."], result: "The caller can read draft during review. A write is denied before changing it." },
      lab: { trace: "Trace allowed and the team comparison. The assertions reject a reader write, an editor write during review and a cross-team read.", debug: "If editor writes pass during review, look for a set union or a check against only the role.", challenge: "After the existing print, dispatch a team1 editor write in edit and read it back as the same team’s reader.", extension: "Run one request with an unknown stage and another with an unknown role. Check the returned status and whether the record changed." },
      takeaway: "An allowed role action must still fit the current stage and the requested resource.",
      check: "Why does a reader’s permission to read during review leave another team’s records out of reach?",
    },
    {
      goal: "Trace a validated API call that records a job before its first response times out.",
      sections: [
        { heading: "Apply role and input checks first", paragraphs: ["The caller must be a publisher and provide an integer item and a nonempty string key. A denial or invalid input returns before the receipt dictionary changes. These are permanent for an unchanged request."] },
        { heading: "Retry the same operation after delayed delivery", paragraphs: ["The mock records the item and job before comparing the virtual delay with the four-unit allowance. A timeout therefore leaves a receipt. A retry reuses the key and finds the original job, combining the week’s timeout, validation and idempotency rules."] }
      ],
      example: { setup: "Send key jan and item 12 with delay six as a publisher. Then retry with delay one.", steps: ["The role and payload pass, so the server stores item 12 with job 1. Six exceeds four and the caller receives timeout.", "The retry finds the same key and item. A delay of one allows the server to return job 1."], result: "Both attempts refer to the single receipt jan: (12, 1). The caller can show which delivery recovered it." },
      lab: { trace: "Read the order of the checks, setdefault and the delay comparison. The assertions verify early rejection, a delayed valid submission and a single stored effect after retry.", debug: "If len(receipts) increases after retry, compare the request key across attempts.", challenge: "After the assertions, send item 13 with key jan and confirm that conflict leaves the receipt for item 12 intact.", extension: "In a copy, add a simulated failure before storing a receipt and compare it with the delay after storage. Retry each using the same key." },
      takeaway: "Check whether the original job already exists when a valid write returns an uncertain delivery status.",
      check: "What evidence shows the timeout happened after the mock worker recorded the job?",
    }
  ],
  // Week 15 · LangGraph and durable state
  [
    {
      goal: "Follow two graph nodes that calculate an invoice by merging partial updates into state.",
      sections: [
        { heading: "Give each node one job", paragraphs: ["LangGraph is a Python library for building workflows from nodes that perform work and edges that direct the next step. A node receives a snapshot, the state at a particular step, and returns the fields it has calculated. This lab uses plain Python functions and dictionaries to demonstrate that pattern. Keeping each calculation separate lets you test it and replay it without sending the invoice."] },
        { heading: "Merge fields into the next snapshot", paragraphs: ["The Python pipe between dictionaries makes a new dictionary. A field on the right replaces the same field on the left. LangGraph calls a field’s merge rule a reducer. The discount node always reads subtotal, so repeating it cannot subtract the discount twice."] },
        { heading: "Choose a merge rule for simultaneous updates", paragraphs: ["A set of passage IDs retains each distinct ID even if a node reports the same passage twice. A set of amounts could collapse two different payments of the same size. Keep transaction IDs when each payment must count separately."] }
      ],
      example: { setup: "An order has three units at 400 minor currency units each. The discount is 100 when subtotal reaches 1,000.", steps: ["Multiply quantity by unit price to get 1,200 and merge the subtotal field into the snapshot.", "Compare 1,200 with 1,000. The discount applies, so merge net of 1,200 minus 100."], result: "The final state records subtotal 1,200 and net 1,100. The original contains only the inputs." },
      lab: { trace: "Read the dictionary returned by each function, then the two merges. The assertions check that the original stays intact and the discount can be replayed.", debug: "If the discount compounds when replayed, check which field discount uses as its starting amount.", challenge: "After the assertions, build a new snapshot with five units at 200 and predict the net exactly at the threshold.", extension: "Write a tax node receiving net. Choose a rounding rule for fractional minor units and test a net that exercises it." },
      takeaway: "Use explicit inputs and merge rules to make each state update predictable.",
      check: "Which information must a snapshot contain before the discount node can run?",
    },
    {
      goal: "Use a decision table to predict where a graph sends each combination of status flags.",
      sections: [
        { heading: "Choose an edge from the state", paragraphs: ["A conditional edge sends work to a destination based on a check. The route function returns labels such as clarify and review. The decision itself only inspects state, so the same input can be replayed without sending a reminder or executing a write."] },
        { heading: "Decide which check wins", paragraphs: ["A request can be both complete and rejected. The rejection check comes first and sends either rejected combination to stop. An absent or unfamiliar rejection flag goes to manual review."] },
        { heading: "Plan for unfamiliar states", paragraphs: ["An older router can receive a newer state such as requires translation. Route unsupported states to a place where someone can review them. Include the new meanings in the table before mapping any unfamiliar label to release."] }
      ],
      example: { setup: "Check all pairs of rejected and complete using False and True for each.", steps: ["For rejected False, route complete False to clarify and complete True to review.", "For rejected True, stop before checking complete. This applies to both of the last two rows."], result: "The table is clarify, review, stop, stop. Calling route on an empty record instead returns manual." },
      lab: { trace: "The product call enumerates four two-flag combinations. The assertion checks their destinations and the fallback for a missing flag.", debug: "If a completed rejected request reaches review, move the rejection check ahead of the completeness check.", challenge: "After the assertions, pass a complete request with rejected missing, then with rejected False. Explain the two results.", extension: "Add an expired flag in a copy and write eight expected destinations before running the expanded table." },
      takeaway: "An explicit routing table makes overlapping conditions and fallback behavior visible.",
      check: "Which condition decides the route when rejected and complete are both True?",
    },
    {
      goal: "Resume a saved order workflow and explain how replay leaves a single order and notification.",
      sections: [
        { heading: "Save enough state to resume", paragraphs: ["A checkpoint is a saved workflow snapshot. It needs the run identity, current data, schema version and next work. The lab stores a JSON string for order o7 just after writing the order, when the next step is notify."] },
        { heading: "Give effects a stable identity", paragraphs: ["A crash can happen after an external effect but before the new checkpoint. Reusing an operation ID lets you recover the receipt for that effect. Here setdefault keeps the existing order and a set keeps one notification ID per order. Both are local stand-ins for durable effects."] },
        { heading: "Choose how often to save", paragraphs: ["If you save after every five steps, a crash just before saving can require replaying five steps. An expensive step may justify an earlier checkpoint. Effects still require receipts because the snapshot alone cannot confirm a remote outcome."] }
      ],
      example: { setup: "Order o7 has amount 40 and next write.", steps: ["Apply write to store amount 40 under o7 and set next to notify. Serialize that snapshot.", "Load it and send the notification. Replaying from the earlier snapshot runs write again with the same order ID before reaching notify."], result: "Both paths end at done with one order and one notification ID." },
      lab: { trace: "Compare first, snapshot and done. The assertions verify the same final snapshot after replay and one entry in each effect store.", debug: "If a reload repeats the order write, print the next field in the saved JSON and check which boundary was saved.", challenge: "After the assertions, pass done back into step and print the returned state and effect counts.", extension: "Use a temporary SQLite database for checkpoints and effect IDs. Reopen it before resuming and compare the counts." },
      takeaway: "A checkpoint chooses where to resume and a stable operation ID controls what a replay can repeat.",
      check: "Why can a valid earlier checkpoint cause the write step to be called again?",
    },
    {
      goal: "Check that a human approval belongs to the reviewer and the exact proposal being released.",
      sections: [
        { heading: "Pause before the effect", paragraphs: ["An approval gate waits for a decision on a proposed action. A reviewer needs to see the destination, parameters and effects. At execution time, verify the role, acceptance and proposal version. This toy gate checks the lead role and the saved action digest."] },
        { heading: "Use a digest to recognize changes", paragraphs: ["A digest is a fingerprint of the proposal’s contents. Sorting keys gives the same JSON representation when fields appear in a different order. Editing the revision changes that representation. Protect the approval record so the fingerprint can be trusted."] },
        { heading: "Check conditions that can change while waiting", paragraphs: ["A quote may expire or stock availability may change even if the action fields stay the same. Recheck those conditions at execution time and send materially changed proposals back to review."] }
      ],
      example: { setup: "Approve a catalog release for revision 3 as the lead, then request release for revision 4.", steps: ["With no decision record, the gate stays closed. Save a True acceptance and the digest for revision 3 to authorize that proposal.", "Change revision to 4 and compute the digest again. It differs even though the title remains catalog."], result: "The gate returns False, True, False for pending, approved and changed proposals." },
      lab: { trace: "Read permitted alongside the three checks. The assertion tests a missing approval, a match and a changed proposal.", debug: "If reordered keys change the digest, inspect whether JSON serialization consistently sorts the keys.", challenge: "After the assertion, print permitted with the original action and a record whose reviewer is guest. Predict the decision.", extension: "Add a virtual expiry to a copy. Decide what happens at the expiry instant and add a probe on either side." },
      takeaway: "Approval authorizes a specific proposal under specific conditions.",
      check: "Why must changing only a catalog’s revision trigger a new decision?",
    },
    {
      goal: "Walk through a state machine and detect an event that tries to skip its review step.",
      sections: [
        { heading: "Look up state and event together", paragraphs: ["A state machine spells out the allowed next state for a given current state and event. The lab stores these as pairs in a dictionary. The same event can be legal in one state and invalid in another."] },
        { heading: "Make invalid transitions explicit", paragraphs: ["A queued release must start, finish and reach review before approval can complete it. Running and review accept a fail event. Completed and failed are terminal, meaning this table offers no way out of them."] },
        { heading: "Check properties across sequences", paragraphs: ["An invariant is a condition that must hold throughout a workflow, such as a completed release having a valid approval and one receipt. Test out-of-order and repeated events alongside the successful sequence so the shortcut cases are visible."] }
      ],
      example: { setup: "Start from queued and play start, finish and approve in order.", steps: ["Look up queued with start and move to running. Then look up running with finish and move to review.", "Look up review with approve and move to completed. Compare with queued plus approve, which has no entry."], result: "The ordered sequence completes and the shortcut raises an invalid-transition error." },
      lab: { trace: "Follow s through the for loop and read the try block for the shortcut check. The assertion also checks failure during review.", debug: "If approve works in queued, inspect the exact key pair that apply uses to read the table.", challenge: "After the test, walk queued through start and fail. Print the resulting terminal state.", extension: "List all five states and four event names. Mark which five of the twenty pairs are accepted by the table." },
      takeaway: "The transition table defines which events can advance each state.",
      check: "Why is approve legal when the release is in review but illegal when it is queued?",
    },
    {
      goal: "Show that a saved pending release accepts the right approval after restart and creates one effect.",
      sections: [
        { heading: "Reload the pending revision", paragraphs: ["SQLite stores workflow state in a local database. The program saves run 7 as pending at revision 2, then closes and reopens the database connection in the same process to simulate a restart. The review request must match both that revision and the lead role before permitting a write."] },
        { heading: "Commit the effect with its transition", paragraphs: ["A transaction groups database changes so they are saved or rolled back together. BEGIN IMMEDIATE claims the right to write before reading the run. The function inserts an effect and moves the run to done within that transaction. The effect table also permits only one row per run ID."] }
      ],
      example: { setup: "After reopening the file, attempt release as guest at revision 2, then as lead at revisions 1 and 2.", steps: ["The guest fails the role check, and the lead’s request at revision 1 fails the saved revision check.", "The lead’s revision 2 request inserts (7, 2) and sets done. Replaying it sees done instead of pending."], result: "The effects query returns [(7, 2)], which shows one local effect after the four attempts." },
      lab: { trace: "Follow the reopened connection and the order of SELECT, INSERT and UPDATE. The assertions verify two denials, a release, a replay denial and one effect.", debug: "If the lead’s request is rejected, inspect the loaded revision and state together.", challenge: "After the assertions and before the second db.close(), query run 7 and print its revision and state.", extension: "In a copy, revise the proposal while it is pending, reopen the database, and compare the decisions for the previous and current revisions." },
      takeaway: "Persist pending state and commit the local effect with the terminal state so a replay can see the completed work.",
      check: "Which field blocks an otherwise matching approval after the effect has committed?",
    }
  ],
  // Week 16 · Multi-agent orchestration
  [
    {
      goal: "Use a supervisor to decide whether a specialist’s price claim has enough evidence to publish.",
      sections: [
        { heading: "Give specialists distinct deliverables", paragraphs: ["A supervisor owns the overall result. The research worker returns a candidate quantity and the row it came from. The verification worker checks that the row exists and contains that quantity. The supervisor applies the acceptance rule to their outputs."] },
        { heading: "Represent incomplete and conflicting work", paragraphs: ["When verification is missing, the claim needs review. When verification runs and rejects the proposal, the result is a dispute. Set a call budget before asking for revised outputs so an unresolved claim can end with a useful status."] },
        { heading: "Check whether workers share a source of error", paragraphs: ["Workers reading the same outdated page may agree on an outdated price. Keep track of which source each worker uses. A verifier consulting an authoritative current edition can catch a mistake repeated by multiple readers of the same old edition."] }
      ],
      example: { setup: "The price list contains row R with value 45.", steps: ["Research returns R and 45. Verification finds the row and compares the equal values, so the supervisor returns publish.", "A missing verifier sends the same claim to review. A verifier checking R and 54 finds a mismatch and returns a dispute."], result: "The same supervisor distinguishes verified, unresolved and contradicted proposals." },
      lab: { trace: "Read the three calls to supervise and the checks assertion. The verifier compares both the row and the quantity.", debug: "If an unknown row passes, inspect the source membership test before looking up its value.", challenge: "After the assertion, propose row S with value 45 and check the supervisor’s result.", extension: "Create two dated price-list editions in a copy. Specify which edition counts and include the edition in each research result." },
      takeaway: "Define the evidence each worker must return and the supervisor’s rule for accepting it.",
      check: "Why does a correct claim remain in review if the verifier is absent?",
    },
    {
      goal: "Define a small delegated task and check its inputs, requested output and permissions.",
      sections: [
        { heading: "Write a subtask contract", paragraphs: ["Delegation asks another worker to complete a defined piece of work. The lab’s Job dataclass gives a name and expected type to the operation, invoice ID and requested output. The frozen setting prevents assignments to its fields after construction. The host still validates values at dispatch."] },
        { heading: "Use the authority both parties share", paragraphs: ["Intersect the parent’s operations with the worker’s operations. Then verify the invoice ID and the output format. Sharing only the requested data reduces what the worker needs to know about the rest of the job."] },
        { heading: "Check what comes back", paragraphs: ["When a worker receives twelve invoice IDs, any flagged ID should belong to that set. A processed count or status for each item helps distinguish a passed invoice from one the worker skipped."] }
      ],
      example: { setup: "The parent can read and write invoices. The reporting worker can read and may return totals.", steps: ["Intersect their rights to get read. Invoice 8 with output total passes the remaining contract checks.", "Request write on invoice 8 and it fails the operation check. Ask for names and it fails the output check."], result: "Only the allowed read with the expected output can be dispatched." },
      lab: { trace: "Read rights as two sets passed into allowed. The assertions cover the accepted read, a forbidden write and an unexpected output.", debug: "If a boolean invoice ID passes, inspect the exact type check.", challenge: "After the assertions, try Job('read', 0, 'total') and Job('read', 1, 'total'). Compare the two decisions.", extension: "Define a response with an invoice ID and a total. Test that a response for a different invoice or with extra fields fails the contract." },
      takeaway: "Delegation defines limited work with a result the parent can check.",
      check: "Why does the parent’s write permission give the worker no write permission here?",
    },
    {
      goal: "Estimate sequential and concurrent waiting time, and see how one worker failure appears in each result.",
      sections: [
        { heading: "Overlap independent waits", paragraphs: ["With one wait after another, add the durations. Concurrent tasks can make progress while another is waiting, so ideal duration approaches the longest wait. A later task that needs all results can begin only after this join."] },
        { heading: "Handle failures before combining outputs", paragraphs: ["The sequential loop catches ValueError and stores None. asyncio.gather with return_exceptions=True gives the exception as one result instead of dropping the other returns. The lab maps it to the same None marker."] },
        { heading: "Decide which results are required", paragraphs: ["A dashboard can show data from available regions and mark an absent one. A task needing all signatures must keep waiting or fail when any signature is missing. Record that rule before measuring whether concurrent runs finish successfully."] }
      ],
      example: { setup: "Three workers wait 20, 30 and 40 ms. The second worker raises a missing error.", steps: ["Waiting in order takes about 20 plus 30 plus 40, or 90 ms before overhead.", "Starting all three together lets their waits overlap. The last wait finishes around 40 ms. Preserve a None at position one for the failed worker."], result: "Both result lists are [0, None, 2]. The ideal wait reduction is from 90 to 40 ms, or a 2.25-fold speedup." },
      lab: { trace: "Compare the sequential await with gather. The assertion checks the identical result lists and positive elapsed times. The printed numbers are ideal times.", debug: "If gather raises instead of returning a partial list, check the return_exceptions setting.", challenge: "Print durations in milliseconds next to the existing output in main. Compare the measured values to the ideal times.", extension: "Limit the concurrent section to two workers in a copy and sketch the resulting start and finish times before measuring it." },
      takeaway: "Concurrent waiting changes when results arrive while the join’s success rule decides which results count.",
      check: "Which worker sets the ideal duration when all three waits can overlap?",
    },
    {
      goal: "Prevent a worker from overwriting a stock value it computed from an outdated revision.",
      sections: [
        { heading: "Put a revision next to the value", paragraphs: ["Two workers can read the same stock count and calculate changes separately. Saving the second precomputed total after the first can erase the first change. A revision is a number that advances whenever the stored value changes."] },
        { heading: "Check the revision in the update", paragraphs: ["The database compares the expected revision while setting the value and incrementing the revision. A row count of zero means the comparison failed. Reread the latest value and repeat the intended addition on that value before trying the update again."] },
        { heading: "Match merge rules to the data", paragraphs: ["Replacing a language preference with the newest choice may fit the task. Replacing an entire citation list can discard independent additions. Tracking sources by stable IDs lets you keep both contributions."] }
      ],
      example: { setup: "Both workers see ten units at revision 1. One adds two and the other adds three.", steps: ["The first writes twelve and advances the revision to 2. The second tries thirteen using revision 1, so no row changes.", "The second rereads twelve at revision 2 and adds its intended three. The update writes fifteen and advances to revision 3."], result: "The final row (15, 3) preserves both increments." },
      lab: { trace: "Follow the WHERE clause and rowcount in update. The assertions check the stale write rejection and the recomputed total.", debug: "If the final count is thirteen, check that the retry adds three to the fresh value.", challenge: "Before db.close(), try a write with expected revision 2 and print rowcount and read(). Explain why the row is unchanged.", extension: "Sketch how two database connections would read the same revision before either update and predict which one gets zero rows." },
      takeaway: "A version check protects the result of work that committed while another worker was preparing an update.",
      check: "Why does the second worker compute fifteen after the conflict?",
    },
    {
      goal: "Transfer a support ticket only after the intended recipient acknowledges the right ticket.",
      sections: [
        { heading: "Send the next owner the essential context", paragraphs: ["A handoff offers a task to a new owner. The offer includes a stable ticket ID, the goal and evidence. The current owner is responsible until the new owner acknowledges the offer."] },
        { heading: "Stop waiting after a defined allowance", paragraphs: ["The lab accepts at most two acknowledgement attempts. A matching ID transfers ownership to billing. Missing or mismatched acknowledgements use the allowance and lead to escalation while support retains responsibility."] },
        { heading: "Guard against late acknowledgements", paragraphs: ["A case could be escalated to finance while an earlier offer to billing waits. Store the active offer revision and reject an acknowledgement for an older offer. This keeps exactly one current owner even when messages arrive out of order."] }
      ],
      example: { setup: "Support offers ticket 9 to billing with two chances to acknowledge it.", steps: ["The first response is missing. Support keeps the ticket and retries.", "The second response contains 9, which matches the summary ID and lets the function set owner to billing."], result: "Billing owns the ticket after two attempts. A matching reply after two failed attempts would be outside this lab’s allowance." },
      lab: { trace: "Read replies[:2] as only the first two replies. The assertions check the accepted handoff and a failed one where a late match is ignored.", debug: "If an acknowledgement for ticket 8 transfers ticket 9, inspect the comparison with summary['id'].", challenge: "After the assertions, pass [9] and then [] to transfer. Compare owner, escalation and attempt counts.", extension: "Give each offer a revision in a copy and test an acknowledgement that names the ticket but references an older revision." },
      takeaway: "Ownership changes only when the active handoff is acknowledged.",
      check: "Who remains responsible when neither of the first two replies acknowledges the ticket?",
    },
    {
      goal: "Compare a reader with a reader-plus-verifier team on the same six invoices and count what changed.",
      sections: [
        { heading: "Use a shared baseline and answer key", paragraphs: ["A baseline is the simpler process you compare against. The reader handles each invoice once. The team adds a review to every invoice. Both outputs are compared with gold, the list of known correct totals in the same order."] },
        { heading: "Separate repairs from new mistakes", paragraphs: ["For each invoice, mark whether review fixes an error, breaks a correct answer or preserves its correctness status. Net accuracy change is fixes minus breaks divided by invoice count. Record the extra checks so you can judge how much review costs."] }
      ],
      example: { setup: "The reader gives 10, 21, 30, 40, 55 and 60. Review replaces three of those values.", steps: ["Review changes 21 to 20 and 55 to 50. Both now match the answer key.", "Review changes 40 to 41, which introduces one new error. Net correct totals rise from four to five on the same six invoices."], result: "The gain is one sixth, about 16.7 percentage points, for six more calls." },
      lab: { trace: "Compare reader and team with gold at each index. The assertion checks two fixes, one break and the rounded accuracy change.", debug: "If the calculation says two more answers are right, inspect the 40 to 41 change alongside the fixes.", challenge: "After the assertions, simulate review only on indexes 1 and 4. Compute accuracy and call count, then explain why this retrospective choice would require a selection rule in a real run.", extension: "Write a rule using information available before verification to select invoices for review. Count calls and net corrections under that rule." },
      takeaway: "Count both the changes in correctness and the additional work when evaluating a team.",
      check: "Which cases explain the difference between two repaired totals and a net gain of one?",
    }
  ],
  // Week 17 · MCP and A2A
  [
    {
      goal: "Trace an MCP tool request from its arguments to a stock count or a useful error.",
      sections: [
        { heading: "Discover and call a named tool", paragraphs: ["Model Context Protocol, or MCP, lets a client discover capabilities exposed by a server. The tools/list response describes available operations. A tools/call request names one operation and provides its arguments. The server validates and performs the operation."] },
        { heading: "Keep the request ID and outcome together", paragraphs: ["JSON-RPC is a convention for calling functions by exchanging JSON messages. A request names a method such as tools/call and carries parameters and an ID. The reply echoes that ID and carries a result or an error. Week 14’s Tool schema and Tool result lessons explain the checks at that boundary. Here a malformed argument receives an invalid-parameters error. A valid lookup for an absent item returns a tool result marked with isError, because the request itself was understood."] },
        { heading: "Refresh stale descriptions", paragraphs: ["A stock tool could add a required warehouse field while keeping its name. A client with an older description may need to rediscover the tool and check the new required field before asking again. Guessing a location could return a valid quantity from the wrong warehouse."] }
      ],
      example: { setup: "The synthetic stock table maps item 7 to a count of 12.", steps: ["Send a request with ID 3, tool name stock and integer argument 7. The handler looks it up and wraps the count in text content.", "Send the string '7' and the handler rejects the argument type before lookup. Send integer 99 and the lookup returns a missing tool result."], result: "The client can distinguish an answer of 12, an argument to repair and a valid lookup with no matching item." },
      lab: { trace: "Read ask as an in-process call to the handler. The assertions check successful text content, error code -32602 and a tool result with isError.", debug: "If the string '7' succeeds, check that the input comparison tests its type before the lookup.", challenge: "After the assertions, print ask(0) and ask(False). Compare the response fields.", extension: "Add a mock tools/list declaration with the existing integer input contract and compare its documented arguments with the handler checks." },
      takeaway: "The reply tells the client how to interpret both protocol errors and lookup outcomes.",
      check: "Why does integer 99 reach the tool even though the server has no stock entry for it?",
    },
    {
      goal: "Read an MCP resource by identifier and explain how the server controls who may discover and read it.",
      sections: [
        { heading: "Give each resource an address", paragraphs: ["An MCP resource exposes context under a URI, a string that identifies something the client can read. The response can describe its content type, such as text/plain, and include the content itself. Here two URIs mark different parts of a fictional handbook."] },
        { heading: "Check permissions at each entry point", paragraphs: ["Listing resources checks scope because even a title or identifier can reveal information. Reading a URI checks the same scope again. The lab responds unavailable both for a missing resource and for one outside the caller’s role."] },
        { heading: "Preserve the revision used as evidence", paragraphs: ["A URI for the current handbook may point to a newer edition next month. Record the revision or retain an authorized snapshot so a reviewer can find the wording behind an earlier answer. Apply permissions again when someone requests that revision."] }
      ],
      example: { setup: "The public section says Doors open at nine. A staff section gives a separate entrance instruction.", steps: ["List resources as a visitor and filter the staff entry out. List again as staff and include both.", "Read the public URI as a visitor to obtain the body. Read the staff URI under that same role and the lookup returns unavailable."], result: "Visitors can use the public text without learning whether a restricted URI exists." },
      lab: { trace: "Follow visible and the read function’s reuse of that filter. The assertions check the two list sizes and the identical unavailable response for missing and restricted entries.", debug: "If a direct read returns the staff body for a visitor, confirm that it reads the filtered mapping.", challenge: "After the assertions, read the staff URI as staff and compare its content fields with the public reply.", extension: "Add a second public handbook revision at a different URI and print what each revision says about opening time." },
      takeaway: "Resource identity tells the client what to request. Authorization controls which identities and contents the server returns.",
      check: "Why does the server check scope again when it receives a complete resource URI?",
    },
    {
      goal: "Fill in a reusable MCP prompt template while keeping its allowed inputs explicit.",
      sections: [
        { heading: "Turn parameters into a message", paragraphs: ["A prompt template is a reusable pattern for the messages sent to a model. MCP can expose it to a user or client as a named interaction. This one accepts a quarter and asks for a turnover summary with units and supporting records."] },
        { heading: "Validate before substituting values", paragraphs: ["The function requires the quarter field and accepts Q1 through Q4. An f-string inserts its value at the braces after the check. The returned user message expresses a request. Any operation it suggests still goes through the server’s permission checks."] },
        { heading: "Keep track of template changes", paragraphs: ["Save the template version and parameters when comparing report quality. A revised instruction can improve formatting while producing unsupported units. Compare the structure and factual support separately on the same reports."] }
      ],
      example: { setup: "Generate a turnover request for Q2, then try an empty request and Q5.", steps: ["Check that the request includes exactly quarter and that Q2 is one of the four allowed values.", "Insert Q2 into the summary instruction and return the user message. The other inputs fail validation before rendering."], result: "The rendered request asks for the Q2 summary, units and supporting records without needing a separate template for that quarter." },
      lab: { trace: "Read the ValueError branches and the message role and text assertions. They cover missing, out-of-range and accepted parameters.", debug: "If the output contains literal braces, check the f prefix on the string.", challenge: "After the assertions, call report with Q4 and compare the text with the Q2 message.", extension: "Add a currency argument with a short allowlist in a copy. Verify that supplying an unknown currency or an extra field raises ValueError." },
      takeaway: "A prompt template makes a repeated request consistent and exposes which values may vary.",
      check: "At what point does the template reject Q5?",
    },
    {
      goal: "Track task identity, progress and a completed artifact from a remote agent.",
      sections: [
        { heading: "Relate status to the original task", paragraphs: ["Agent-to-Agent, or A2A, concerns coordination with an agent that can carry out its own work. A request can yield progress updates and eventually an artifact such as a report file. Use the task identifier to keep unrelated requests and files apart."] },
        { heading: "Check compatibility before accepting an artifact", paragraphs: ["The teaching adapter compares task IDs and versions before interpreting states. A working response describes progress, and a completed response contributes an artifact. The lab uses simplified dictionaries to illustrate the lifecycle."] },
        { heading: "Handle delayed updates", paragraphs: ["A late working update should not reopen a completed task. Track the update order if the adapter supplies it or ask the remote system for its current state. After a local timeout, use the same task ID to check whether remote work still finished."] }
      ],
      example: { setup: "The client is waiting for task T1 from adapter version 1.", steps: ["Receive working for T1 and version 1. The fields match, but the artifact is still pending.", "Receive completed for the same ID and version. Extract report.csv. A completion for T2 would instead stop as incompatible."], result: "The accepted reply is done with report.csv, tied to T1." },
      lab: { trace: "Follow collect through its update list. The assertions cover timeout on working alone and the wrong task and version.", debug: "If a T2 artifact is accepted, check that compatibility is verified before the completed branch.", challenge: "After the assertions, pass an empty list of updates and explain why it returns the same status as a list with only working.", extension: "In a copy, store a completed task by ID and replay the completed update twice. Check that you attach one artifact." },
      takeaway: "Match every update to the expected task and accept a result only at the appropriate state.",
      check: "After a local timeout, what identifier helps you learn whether the remote task finished?",
    },
    {
      goal: "Check operation, region and expiry for a read-only reporting account.",
      sections: [
        { heading: "Grant only what the task needs", paragraphs: ["Least privilege gives an identity the smallest useful set of operations, data scope and duration. A report reader needs regional totals for a limited period. The administrator has a separate operation set that includes changes."] },
        { heading: "Enforce each restriction during the call", paragraphs: ["The grant stores operations, region and expiry. The current time must be strictly less than expiry, the region must match, and the operation must be listed. An unknown account starts with no operations. An underlying read-only database adds another check on writes."] },
        { heading: "Limit access at the process too", paragraphs: ["A database connection can forbid writes while its process account still has permission to modify the file. Limit the process identity and its accessible paths as well as the operations exposed by the interface."] }
      ],
      example: { setup: "The reporting grant allows total in west and expires at time 20.", steps: ["At time 19, compare the clock, region and operation. All three accept a request for the west total.", "At time 20, the clock comparison fails. At time 19, asking for east or requesting change fails a different check."], result: "Only requests inside all parts of the grant succeed. The administrator’s separate west change grant extends to time 40." },
      lab: { trace: "Read the three conditions inside permits. The assertions check a valid read and independent denials for write, scope, expiry and an unknown user.", debug: "If the grant works at time 20, check whether the time comparison mistakenly includes the expiry instant.", challenge: "After the assertions, try the administrator’s change at times 39 and 40 in west. Compare the two decisions.", extension: "Give a separate identity one short-lived grant for a second region’s aggregate only, then test region, expiry and disallowed operations individually." },
      takeaway: "Least privilege narrows who can do which work, on what data, and for how long.",
      check: "Why does the reporting account lose access exactly at time 20?",
    },
    {
      goal: "Run the local MCP stock server transcript and identify the discovery response, stock count and argument error.",
      sections: [
        { heading: "Start a session and discover the lookup", paragraphs: ["The fixture sends one JSON-RPC message per line. It initializes the server under the lab’s pinned protocol revision, sends an initialized notification and requests tools/list. The notification has no ID, so it gets no response."] },
        { heading: "Validate a call before reading SQLite", paragraphs: ["The advertised stock tool needs an integer ID. The lab opens the seeded database in read-only mode and supplies the value separately to the fixed SQL query. In live mode, standard output carries protocol messages, so keep debugging prints off that output stream."] }
      ],
      example: { setup: "The transcript contains two calls after initialization and discovery, one with 7 and one with the string bad.", steps: ["Discard the notification from the response count. The discovery response names stock and declares its argument schema.", "Use integer 7 to read the row with count 12. The string fails the type check and receives error code -32602."], result: "The four replies show one initialization, one discovery, one successful lookup and one argument error." },
      lab: { trace: "Follow methods, messages and replies in the default run. The assertions verify the reply count, advertised name, stock value and error code.", debug: "If there are five replies, check that a message with no ID is skipped.", challenge: "After the assertions, inside the default run, create a new sink with io.StringIO(). Copy the messages, change the last call’s argument from 'bad' to integer 99, and pass the revised transcript to serve with the new sink. Parse its last reply and check result.isError.", extension: "Save the Python script as lab.py. After the fixture builds messages, write them to requests.jsonl with one json.dumps(message) string per line. Run the fixture once to create that file, then run python3 lab.py --serve < requests.jsonl in the same terminal folder. The < sends the file to standard input. Compare replies by ID with the default run." },
      takeaway: "Discovery, argument validation and read-only data access each play a part in the completed lookup.",
      check: "Which message explains the difference between five inputs and four replies?",
    }
  ],
  // Week 18 · Memory and agentic RAG
  [
    {
      goal: "Pack recent conversation into a small budget while keeping an important constraint available.",
      sections: [
        { heading: "Keep the active task in memory", paragraphs: ["Short-term memory carries the current goal, constraints and intermediate decisions while a task runs. Keep a critical instruction in an explicit field so a long conversation cannot crowd it out of the recent messages."] },
        { heading: "Build a window from the newest end", paragraphs: ["Deduct the constraint’s cost first, then add messages from newest to oldest until the next message cannot fit. Reverse the retained items to restore reading order. The lab counts whitespace-separated words as simple budget units. A deployed model may split text into different-sized tokens."] },
        { heading: "Preserve attribution in a summary", paragraphs: ["A summary can mistake a suggestion for a confirmed decision. Record whose decision it was and when it was confirmed. When the learner corrects a detail, update its explicit field and retain the source turn."] }
      ],
      example: { setup: "The budget is nine units. The constraint costs four, and the messages in order cost four, three and two.", steps: ["Reserve four for the constraint, leaving five. Spend two on the newest message and three on the preceding one.", "The oldest message costs four with zero left. Stop adding messages and return the retained two in their original order."], result: "The constraint and the two most recent messages fit exactly within nine units." },
      lab: { trace: "Follow left and chosen in window. The assertions verify nine units for the last two messages and four for the constraint alone.", debug: "If recent messages are displayed backward, check the final slice that reverses chosen.", challenge: "After the assertions, call window(8) and count the cost of the returned strings. Explain why some capacity can remain unused.", extension: "Add an older summary under a separate budget and verify that a condition containing only or never survives the rewrite." },
      takeaway: "Reserve space for critical state before fitting the newest conversation into the remaining budget.",
      check: "Which message is removed first when nine units drop to eight?",
    },
    {
      goal: "Save a consented preference across sessions, reject a stale update and remove it when asked.",
      sections: [
        { heading: "Save facts with owner and source", paragraphs: ["Long-term memory retains selected information across sessions. The lab dictionary models that behavior in one run. Each format preference belongs to a user and records a value, time and source. A consent check comes before saving it."] },
        { heading: "Order changes before writing", paragraphs: ["An older message may arrive after a correction. Compare times before replacing the record, and accept only a newer value. Delete the saved record and remove any search index entries that point to it."] },
        { heading: "Recall preferences in the right scope", paragraphs: ["A user might want short navigation answers and detailed study explanations. Store which task a preference applies to so a correction for one activity leaves the other preference usable."] }
      ],
      example: { setup: "Ada consents to PDF at time 10 and changes her preference to EPUB at time 12.", steps: ["Save the value PDF with time 10, then replace it with EPUB because 12 is newer.", "A delayed PDF update arrives for time 11 and fails the time check. Deleting Ada’s entry removes the current preference."], result: "Before deletion recall sees EPUB. After deletion there is no format record for Ada." },
      lab: { trace: "Follow consent, stored at and the deletion. The assertions verify initial refusal, correction, stale write refusal and absence after deletion.", debug: "If the delayed PDF wins, check that the incoming time must be greater than stored at.", challenge: "After the existing deletion, save a format for a second synthetic user and check that Ada’s key is still absent.", extension: "Record a deletion version and test that an update older than that version cannot recreate a deleted preference." },
      takeaway: "Long-term memory needs explicit ownership, correction order and deletion behavior.",
      check: "Why does the PDF update from time 11 leave EPUB from time 12 in place?",
    },
    {
      goal: "Order a research plan by its prerequisites and explain why a failed fetch blocks synthesis.",
      sections: [
        { heading: "Draw which tasks depend on each other", paragraphs: ["A directed acyclic graph is a set of one-way dependencies with no loop. Topological sorting places every prerequisite before the step that uses it. Independent tasks may be ready together and can run in either order."] },
        { heading: "Check both order and outcome", paragraphs: ["A dependency being earlier in the order only means it had a chance to run. The executor checks that it succeeded before starting the dependent work. A failed fetch blocks synthesis and leaves verification blocked as well."] },
        { heading: "Find the chain that sets completion time", paragraphs: ["The critical path is the longest dependent chain. If extraction takes four minutes and verification needs three more, starting a separate one-minute format selection during extraction still leaves a best time of seven minutes. Improving an independent format step cannot shorten that chain."] }
      ],
      example: { setup: "Fetch and format are independent. Synthesis needs both, and verify needs synthesis.", steps: ["Allow fetch and format to run. Mark fetch failed and format ok.", "Before synthesis, inspect both prerequisites and find the failed fetch. Mark synthesis blocked. Verify sees the blocked synthesis and is also blocked."], result: "One independent task can finish while both downstream tasks wait for a successful evidence path." },
      lab: { trace: "Read the outcomes mapping and CycleError check. The assertions compare a failed fetch with a full successful run and check that cycles cannot be sorted.", debug: "If verify runs after a failed fetch, examine whether execute checks the outcomes of its immediate parents.", challenge: "After the cycle test, run execute(deps, 'format') and compare which states differ from bad.", extension: "Design an alternative fetch path with a one-attempt fallback. Require one valid source result before allowing synthesis." },
      takeaway: "A valid task order gives each prerequisite a chance to run. Its outcome determines what may run next.",
      check: "Why does formatting finish when fetch fails?",
    },
    {
      goal: "Allocate a model’s context to required instructions, evidence and the answer it will generate.",
      sections: [
        { heading: "Reserve fixed space first", paragraphs: ["Week 5’s Context window introduced the shared limit for input and generated output. Week 4’s Tokenisation explains why a token can be smaller than a word. Count the encoded request and reserve space for system instructions, tool descriptions, the question, memory and the answer. The remaining space is available for evidence."] },
        { heading: "Pack whole passages", paragraphs: ["The lab’s greedy packing rule visits passages in order and accepts any that fits the remaining space. Keeping passages whole can preserve units and citations. The token count in an actual request also includes separators and message framing."] },
        { heading: "Keep related facts together", paragraphs: ["A fare comparison may need both the base price and the surcharge rule. A bundle costing 600 plus 250 tokens fits in 1,000 and leaves 150. Taking an unrelated 500-token passage first can crowd out part of the required bundle."] }
      ],
      example: { setup: "Start with 8,192 tokens. Reserve 1,024 for system and tools, 512 for the request, 1,024 for memory and 2,048 for output.", steps: ["Add the fixed costs to get 4,608, then subtract them from 8,192 to leave 3,584.", "Take passage a at 2,000, leaving 1,584. Skip b at 2,100 and take c at 1,500."], result: "Passages a and c fit with 84 tokens left for evidence." },
      lab: { trace: "Read the two assertions for initial space and final selection. Follow remaining after each passage.", debug: "If c is missing, check that a skipped passage neither lowers the balance nor stops the scan.", challenge: "After the assertions, repeat the loop with an output reserve of 2,132. Predict how many tokens are left after packing.", extension: "Give passages relevance scores and compare two different input orders with the same budget. Identify which order retains more useful evidence." },
      takeaway: "Evidence competes for the share of context left after fixed costs and output space.",
      check: "What happens to evidence space when the output reserve grows by 100 tokens?",
    },
    {
      goal: "Apply a time limit and a capacity limit to a memory store, then check that its search index agrees.",
      sections: [
        { heading: "Expire items before serving them", paragraphs: ["Time to live, or TTL, sets how long a stored item can be used. The lab removes a row when the clock reaches or exceeds its expiry. Last-access time is a separate field used to decide which fresh item to remove if space runs low."] },
        { heading: "Evict the least recently used item", paragraphs: ["Eviction is removal under a storage rule. When capacity is exceeded, choose the remaining item with the oldest last-access time. If times tie, the lab uses the key to choose consistently. Remove the row and its index entry together."] },
        { heading: "Handle explicit deletion separately", paragraphs: ["A cache entry removed for space can often be regenerated from the retained fact. A deleted user preference must remain absent when the index is rebuilt. Keep a deletion record that supersedes earlier writes where replay is possible."] }
      ],
      example: { setup: "At time 10, A expires at 10. B, C and D are fresh, with last accesses at 2, 6 and 8. The capacity is two.", steps: ["Remove A first because its expiry has been reached. Three fresh items remain.", "Compare their access times. B is oldest and must leave to reduce the store to two."], result: "Both the store and the index contain C and D." },
      lab: { trace: "Follow the expiry loop and the capacity loop in evict. The assertion compares the final store keys and index membership.", debug: "If the index still returns A, inspect both places where rows are deleted and make sure each also removes its index key.", challenge: "After the assertions, call evict(10, 1). Predict which item remains and check both data structures.", extension: "Reset the rows in a copy with two equal last-access times. Predict which key loses the tie and confirm the expiry values stay unchanged." },
      takeaway: "Check freshness first, then choose which remaining entries can fit and update every retrieval path.",
      check: "Why would increasing capacity to four at time 10 still remove A?",
    },
    {
      goal: "Run a two-source fee comparison and show how the cache changes the number of reads without losing citation revisions.",
      sections: [
        { heading: "Collect one fact per required region", paragraphs: ["The comparison needs an east fee and a west fee. Each cached fact is stored under the requesting user and region and comes with its source revision and expiry. A missing or expired entry causes a source read. The revision IDs travel with the result."] },
        { heading: "Check whether all evidence fits", paragraphs: ["The lab’s budget counts evidence records. With room for just one record, the function returns an unresolved result. This combines the week’s scoped memory, expiry, evidence selection and completion check."] }
      ],
      example: { setup: "At time zero, east costs 35 and west costs 20. The entries expire after five time units.", steps: ["Read both records and subtract 20 from 35 to get 15. At time two, both are still fresh and the same difference uses zero reads.", "Change east to 40 with revision e2 and run at time six. Both entries expired, so fetch them again and subtract 20 from 40."], result: "The refreshed difference is 20 with e2 and w1. The run at time seven reuses those versions with zero source calls." },
      lab: { trace: "Follow the key, expiry and limit checks in research. The assertions cover a warm cache, stale evidence and insufficient context.", debug: "If time six still returns 15, inspect the expiry comparison and check that the cache is refreshed before appending evidence.", challenge: "After the existing output, run research('ben', 7, 2). Predict the result and number of calls for a different user.", extension: "Run the same user immediately before and at expiry in a clean copy. Make a table of evidence revisions and calls." },
      takeaway: "Scoped, expiring memory can save calls while preserving the source revisions behind the answer.",
      check: "Why can the function return None with zero calls when evidence is already in memory?",
    }
  ],
  // Week 19 · Context and harness engineering
  [
    {
      goal: "Read a bounded harness trace and explain why the model’s repeated lookup stops.",
      sections: [
        { heading: "The harness runs the tools", paragraphs: ["A harness is the host code around the model. It runs the proposal-and-observation cycle from Week 13’s Agent loop. Before calling a tool, it checks a registry of permitted tool names, applying the explicit permission pattern from Week 14’s Allowlist. The host records the observation for the next turn."] },
        { heading: "Budget the loop and inspect its trace", paragraphs: ["Each turn uses a slot. A finish proposal returns its answer, an unrecognized action returns blocked and exhausting all turns returns limit. The trace lists tool calls and returned observations in order. Use a separate time limit when a single action can hang."] },
        { heading: "Record write intent before dispatch", paragraphs: ["A billing tool can commit an invoice while its reply is lost. A durable operation ID helps recover the original receipt. After a restart, a saved completed intent can supply an observation directly and a dispatched intent can be reconciled by its ID."] }
      ],
      example: { setup: "The mock model always requests lookup for A. The tool returns 5 and there are two turns.", steps: ["On the first turn, lookup is in the registry. Run it and append the pair lookup, 5.", "On the second turn, the model sees the trace and makes the same proposal. Append another pair, then leave the loop because the budget is used."], result: "The harness reports limit with two observations. The trace shows the catalogue did return a value." },
      lab: { trace: "The assertions check the limit, trace length and refusal of an action missing from the registry.", debug: "If you see a third lookup, check whether the loop adds an extra turn beyond range(limit).", challenge: "After the assertions, give run a fake model that requests lookup when the trace is empty and finish with the observed value afterward.", extension: "In a copy, print a separate status for repeated proposals. Include a catalogue version so a lookup after a catalogue change still gets a chance." },
      takeaway: "The harness controls tool execution and can explain incomplete runs from the observations it recorded.",
      check: "Which trace entry shows that the first lookup found a value?",
    },
    {
      goal: "Choose context that can answer a question and measure the space it saves.",
      sections: [
        { heading: "Start with what the answer requires", paragraphs: ["Context is the input a model can see for a request. Find the key fact first. For a returns question, the deadline is useful context. Store hours use budget but do not establish the deadline."] },
        { heading: "Count size and check meaning", paragraphs: ["The lab splits text on whitespace and counts the resulting words. A production tokenizer may split punctuation, words and numbers differently. A smaller prompt should still carry the deadline and any exception that could change the answer."] },
        { heading: "Keep source and revision together", paragraphs: ["Two relevant passages may state different deadlines from different editions. Preserve dates or revisions so the selector can choose the current policy. Keep qualifiers attached to the rule they modify."] }
      ],
      example: { setup: "A customer asks about a return. The two documents say Returns within 14 days and Store opens at nine daily.", steps: ["Count the two documents as four plus five words, or nine units.", "Select the returns sentence and check that it retains 14 and the unit days."], result: "The context shrinks from nine units to four while keeping the fact the question needs." },
      lab: { trace: "Read docs, chosen and size. The assertions check the original and selected sizes and the presence of 14.", debug: "If the returns sentence is missing, check that the selector applies lower() before looking for the lowercase word.", challenge: "After the assertions, append an old returns policy to a new list and apply the same selection. Explain why keyword matching alone now leaves a decision to make.", extension: "Tag each deadline with a revision and select only the latest applicable version. Verify that the answer changes when the current version changes." },
      takeaway: "Judge context selection by the answer it supports as well as by size.",
      check: "Which words give both the amount and unit of the return window?",
    },
    {
      goal: "Delegate a fee total to a subagent and independently check what it returns.",
      sections: [
        { heading: "Give the worker only its inputs", paragraphs: ["A subagent is a specialist invoked for part of a larger task. This worker receives a tuple of fee amounts. The parent keeps customer information and remains responsible for accepting or rejecting the answer."] },
        { heading: "Check structure and meaning", paragraphs: ["The returned object must have one integer field, total. Check the field’s value by adding the original fees. A well-formed answer can still contain incorrect arithmetic."] },
        { heading: "Keep quantities attached to their meaning", paragraphs: ["A shipping weight of 1.2 kilograms and a net weight of 950 grams describe different measurements. Require the field name, unit and source revision with extracted numbers. Compare values only after confirming they refer to the same property."] }
      ],
      example: { setup: "The parent holds fee amounts 12 and 8 along with a customer field.", steps: ["Pass the tuple (12, 8) to the worker. Accept an object with the single field total if its value is integer 20.", "Reject total 21 because it fails the sum check. Reject an object with total 20 and an extra field because it fails the agreed shape."], result: "The parent accepts only the answer that meets both requirements." },
      lab: { trace: "Follow delegate through argument projection and the checks on result. The assertions exercise a correct return, a wrong sum and an extra field.", debug: "If the extra field passes, compare the whole set of keys with the one allowed key.", challenge: "After the assertions, have a worker return 20.0 in total and see what the type rule does.", extension: "Define a worker that returns a quotation and character offsets. Reconstruct the excerpt from the original string before accepting it." },
      takeaway: "A delegated result needs a meaningful contract the parent can verify.",
      check: "Why does a worker returning a correctly shaped total of 21 fail?",
    },
    {
      goal: "Compare two versions of a reusable document validation skill.",
      sections: [
        { heading: "Package a procedure and its contract", paragraphs: ["A skill is a reusable procedure with a short description, required inputs, ordered instructions and a check for completion. The host can discover it by description before loading the full instructions. This lab represents two versions as different lists of required fields."] },
        { heading: "Evaluate actual usable values", paragraphs: ["The second version checks owner as well as title. The validator strips whitespace before testing a field, so a blank value fails even when the key is present. Keep fixtures from earlier versions to see which documents need updating."] },
        { heading: "Test selection and execution separately", paragraphs: ["Several invoice procedures might have similar names but different outcomes. Test whether the caller chooses the intended procedure, then invoke that procedure directly to test its instructions. A wrong selection can hide a correct implementation."] }
      ],
      example: { setup: "April has a title and an owner field containing a space.", steps: ["Under version 1, check title alone and find no missing field.", "Under version 2, check owner too. Stripping its space yields an empty value, so report owner as missing."], result: "Filling owner with Jo makes the record pass version 2 without changing its title." },
      lab: { trace: "Compare the required tuples and the three missing checks. They verify the version change and a corrected record.", debug: "If a blank owner passes, inspect the strip call before the truth test.", challenge: "After the assertions, create a record with owner Jo and an empty title. Predict the missing field under both versions.", extension: "Add a third version requiring a review date and list which of your existing records pass version 2 but fail version 3." },
      takeaway: "A versioned skill makes it possible to test exactly what completion requires.",
      check: "Why does the owner field fail in version 2 even when the dictionary contains that key?",
    },
    {
      goal: "Use a before-tool check and after-tool timing hook to record the duration of a permitted lookup.",
      sections: [
        { heading: "Place each hook at a meaningful boundary", paragraphs: ["A hook runs at a defined point in an operation. The dispatch guard checks permission before entering the tool. The after-tool hook records timing in finally so it can run even if the tool raises an error."] },
        { heading: "Measure elapsed time with a steady clock", paragraphs: ["Take one reading just before the allowed tool and one as it exits, then subtract. A monotonic clock advances independently of calendar time adjustments. The lab feeds two fixed readings so the timing assertion is reproducible."] },
        { heading: "Account for audit delivery failures", paragraphs: ["If an audit record is required, a local transaction can save the business update and an outgoing audit event together. A publisher can retry forwarding that event using its ID. This avoids treating a delivered event as fresh after an acknowledgement is lost."] }
      ],
      example: { setup: "The fake clock returns 100 and 137 ms. Only read is permitted.", steps: ["The disallowed action returns denied before reading the clock or calling its function.", "The permitted read takes the 100 reading and returns 7. The finally block takes 137 and records 137 minus 100."], result: "The trace contains one entry, read at 37 ms." },
      lab: { trace: "Follow the permission guard before next(clock), then the finally block. The assertions check the deny response, the read result and the single timing record.", debug: "If the clock iterator runs out, check whether the denied proposal used a reading.", challenge: "After the assertions, reset clock to iter([200, 215]) and call read again. Inspect the appended duration.", extension: "Reset the clock again and pass a tool that raises. Catch the original exception in the caller and verify that timing is still recorded." },
      takeaway: "The order of hooks determines which work they can prevent or observe.",
      check: "Why are both clock values still available after the first denied dispatch?",
    },
    {
      goal: "Run an order through validation and pricing within a shared action budget.",
      sections: [
        { heading: "Give each tool the required fields", paragraphs: ["The review harness copies sku and qty into a small view. This is the worker’s input contract. The validation tool returns a boolean for whether the quantity is a positive integer. The pricing tool uses the product code, or SKU, and returns a unit price or None for a missing product. Those return values form the output contract."] },
        { heading: "Require both observations to finish", paragraphs: ["The fixed sequence validate then price illustrates the ordered procedure from this week’s Skill lesson. The harness checks its budget and tool registry before each action, logs the outcome and routes failed validation or missing pricing to review. The final multiplication runs once both stages succeed."] }
      ],
      example: { setup: "Order A has three units. The price table gives A a unit price of seven.", steps: ["Spend the first action validating quantity 3. The result is True.", "With a second slot, look up A and get 7. Multiply 3 by 7 to produce 21."], result: "A two-action budget returns 21. A one-action budget stops after validation with incomplete." },
      lab: { trace: "Follow view, tools and trace inside review. The assertions check the limited budget, successful total and review for quantity zero.", debug: "If a one-slot run gives a total, check the budget guard before the price call.", challenge: "After the assertions, call review with sku B and budget two. Explain which observation sends the order to review.", extension: "In a copy, add version selection for the procedure. Let version 1 run validation and pricing and version 2 add a discount step afterward. Check that version 2 needs a third action slot while version 1 still finishes with two." },
      takeaway: "A reusable harness finishes only when its contract, tool checks and action budget all allow the required steps.",
      check: "Why is a valid quantity alone insufficient to issue the total?",
    }
  ],
  // Week 20 · Agent evaluation
  [
    {
      goal: "Create labeled booking cases that verify accepted values and expose range and type mistakes.",
      sections: [
        { heading: "Write down the observable requirement", paragraphs: ["A gold dataset pairs sample inputs with expected outcomes chosen independently of the system being tested. Give each case a stable ID and tag. Here the requirement is a whole-number booking size from 1 through 12, with distinct cases for range and type errors."] },
        { heading: "Know what the fixture proportions measure", paragraphs: ["A fixture is a deliberately prepared test input. Choosing extra cases near the boundary helps reveal mistakes. The fraction of accepted cases in a designed fixture describes the test’s composition. Estimating live acceptance would require data representing actual requests."] },
        { heading: "Report slices so averages stay interpretable", paragraphs: ["A slice is a group of cases with a shared property, such as language or input type. Equal counts at 90% and 70% success give an 80% fixture average. A population split 90% and 10% across the two groups instead gives 88% under those same group rates."] }
      ],
      example: { setup: "Build cases for integers 1 to 12, four integers outside the range and four invalid types.", steps: ["Label the first twelve accepted and tag them valid. Tag the next four range and the remaining four type, with acceptance False for both groups.", "Count 20 unique IDs and 12 accepted outcomes. Divide 12 by 20 to get 60%."], result: "The dataset deliberately includes eight invalid examples, including a boolean that must be rejected." },
      lab: { trace: "Follow enumerate to see how each case receives its ID. The assertions check unique IDs, accepted count and the True input’s rejection.", debug: "If the boolean is labeled valid when you test a booking function, check exact type as well as the range.", challenge: "After the assertions, group gold by tag and print its three counts. Find which tag contains the string '3'.", extension: "Add related examples such as a booking and its cancellation, then use booking ID to keep related records together when splitting the dataset." },
      takeaway: "A reference case documents what counts as correct and which requirement the example tests.",
      check: "Why does this dataset include both the integer 3 and the string '3'?",
    },
    {
      goal: "Measure how often a mock judge agrees with people and how often it lets a rejected response through.",
      sections: [
        { heading: "Give a judge observable criteria", paragraphs: ["An LLM-as-judge uses a model to score responses against a rubric, a list of criteria. Ask it to cite the words supporting each decision. Compare the judge’s verdicts with reviewed human labels on the same responses."] },
        { heading: "Use the denominator for the error you care about", paragraphs: ["Agreement divides matching verdicts by all responses. False approval rate divides wrongful approvals by responses rejected by humans. False rejection rate uses human-approved responses as its denominator. Each metric answers a different question."] },
        { heading: "Look at both kinds of label", paragraphs: ["When people approve 90 of 100 responses, a judge that approves everything gets 90% agreement. It still misses all ten rejects. A confusion matrix lists each human and judge label pair so that pattern is visible."] }
      ],
      example: { setup: "Humans approve the first three of six responses. The mock judge accepts responses one, three and five.", steps: ["Match approval on one and three and rejection on four and six. That makes four agreements in six trials.", "Of the humans’ three rejections, the judge approves response five. That is one false approval out of three human rejections."], result: "Agreement is about 0.667 and the false approval rate is about 0.333." },
      lab: { trace: "Read each pair as (human, judge). The assertions check both ratios before rounding.", debug: "If false approval is one sixth, check that the denominator counts only human rejections.", challenge: "After the assertions, calculate false rejection using the pair (1, 0) and print its denominator.", extension: "Show paired responses in each order during a test of a judge and record judgments that change with position." },
      takeaway: "Report the types of disagreement that matter to the decision alongside overall agreement.",
      check: "Why can a judge have high agreement and still be poor at identifying unacceptable answers?",
    },
    {
      goal: "Check a whole action trace to tell whether verification succeeded before publication.",
      sections: [
        { heading: "Evaluate the path to the answer", paragraphs: ["A trajectory is the sequence of actions and their outcomes, like the action and observation pairs in Week 13’s ReAct lesson. The after-tool hook from Week 19’s Hook lesson can record each observation after its tool runs. Evaluating that trace exposes whether verification actually succeeded before the publication shown at the end."] },
        { heading: "Update the check from each observation", paragraphs: ["The validator starts with verified False. Each verify outcome updates that flag. An action other than verify must be publish and must follow a successful verification. A valid trace also fits the action limit and ends in a successful publish."] },
        { heading: "Allow independent steps in either order", paragraphs: ["If expense approval needs both conversion and receipt checks, either prerequisite can finish first. Track their results for the same expense and revision. An edited amount should invalidate its old conversion even if the final approval looks unchanged."] }
      ],
      example: { setup: "Both runs end with publish, True. In the first, verify returned True. In the second, verify returned False.", steps: ["Read the first verify outcome and set verified True. The subsequent publish satisfies the prerequisite.", "In the second run, verified remains False. The validator stops as soon as it encounters publish."], result: "The first trajectory passes. The second fails despite its final event reporting successful publication." },
      lab: { trace: "Follow verified and the final event test. The assertions reject failed verification and a four-event trajectory beyond the limit.", debug: "If the second trace passes, check whether the loop uses the verify outcome instead of just the action name.", challenge: "After the assertions, try a single publish event and a trace ending after verify. Explain why each fails for a different reason.", extension: "Carry a revision with each event in a copy and require the successful verification and publication to use the same revision." },
      takeaway: "An acceptable result includes the required process, especially checks that must happen before a side effect.",
      check: "What evidence in the trace distinguishes the two runs that both end with publish, True?",
    },
    {
      goal: "Compare a candidate with the previous version on paired cases and apply a release tolerance.",
      sections: [
        { heading: "Compare each case with itself", paragraphs: ["A regression is a previous success that the candidate loses. A recovery is a previous failure that the candidate fixes. Pair results for the same case ID so you can tell which cases changed even when the overall rates match."] },
        { heading: "Express the difference in percentage points", paragraphs: ["Subtract the old success percentage from the new one. Equivalently, subtract losses from recoveries and divide by all cases, then multiply by 100. Compare the result with a tolerance decided before seeing the results."] },
        { heading: "Inspect failures by importance", paragraphs: ["Sparse critical cases can be invisible in an aggregate. A release rule may require zero new failures in a high-impact slice even when total success rises. Keep the failed IDs with the summary so a reviewer can inspect the change."] }
      ],
      example: { setup: "An old version passes 18 of 20 cases. The candidate loses three of those and fixes one old failure.", steps: ["The candidate has 18 minus 3 plus 1, or 16 successes. The rates are 90% and 80%.", "Subtract 90% from 80% to get a loss of ten percentage points. Compare that with a five-point allowed loss."], result: "The gate returns hold and reports the three lost case indexes." },
      lab: { trace: "Read the old and new pairs, the lost indexes and gain count. The assertion checks a ten-point loss and three regressions.", debug: "If the change is positive, inspect the order of subtraction in points.", challenge: "After the assertions, compute the same metric with one of the lost cases restored. Check whether it meets the five-point tolerance.", extension: "Label a small set of critical cases and build a second check for any new failure among those IDs." },
      takeaway: "Pairing results makes regressions and recoveries visible behind the release score.",
      check: "What is the net accuracy change if one old success is lost and one old failure is fixed?",
    },
    {
      goal: "Calculate a task success rate that counts every request, including timeout and unsafe outcomes.",
      sections: [
        { heading: "Choose what counts as one task", paragraphs: ["Use the original request as the unit even if it triggers several tool calls. A task passes only when it meets its full completion rule. Keep every request in the denominator and assign outcomes for delays or unsafe results."] },
        { heading: "Estimate uncertainty from the number of tasks", paragraphs: ["For independent pass-or-fail trials, multiply the estimated success proportion p by one minus p, divide by task count n and take the square root. This approximate standard error describes how much a measured proportion can vary across repeated samples. Related cases can make this estimate too small."] },
        { heading: "Measure joint success when there are several requirements", paragraphs: ["If 90 of 100 answers are correct and 92 arrive on time, count how many do both. If 85 do, the joint rate is 85%. Multiplying the two individual rates would assume independence between correctness and timeliness."] }
      ],
      example: { setup: "Twenty requests give 16 safe completions, three timeouts and one unsafe outcome.", steps: ["Divide 16 by all 20 to get 0.80. Dropping the timeouts would instead use a denominator of 17.", "Multiply 0.80 by 0.20, divide by 20 and take the square root of 0.008."], result: "The estimated rate is 80% with an approximate standard error of 0.089, large compared with a two-point change." },
      lab: { trace: "Read the counts in status and both formulas. The assertions verify the rate and a narrow range around the estimated standard error.", debug: "If p is about 0.94, see whether you removed timeouts before counting the denominator.", challenge: "After the assertions, recompute both metrics for a list containing twice as many independent tasks with the same proportions.", extension: "Group sample outcomes by language and report successes, total tasks and the approximate standard error for each group." },
      takeaway: "Define success and the denominator before scoring, then interpret the rate alongside its uncertainty.",
      check: "Why does a correct answer delivered too late still count as a failed task when timeliness is required?",
    },
    {
      goal: "Combine a reference answer and a tool-use rule to decide whether a stock checker should replace its baseline.",
      sections: [
        { heading: "Check both count and procedure", paragraphs: ["The evaluator looks up each known stock quantity by SKU. The lab’s acceptance rule requires an exact quantity and one read action. It reports missing or different action paths as procedure errors and wrong counts after a valid read as value errors."] },
        { heading: "Keep the baseline comparable", paragraphs: ["Compare both runs on the same three stock items with the same rules. This brings together the week’s gold cases, trajectory checks, task success rate and regression gate. Keep the failed SKU and reason to trace each repair."] }
      ],
      example: { setup: "A, B and C should contain 8, 2 and 0. The candidate returns 8 after a read, 2 after a write and 1 after a read.", steps: ["A passes both checks. B has the expected quantity but fails the read-only procedure.", "C performs the required read but returns one instead of zero. Only one of three tasks passes, while the baseline passes all three."], result: "The release gate holds the candidate and records a procedure error for B and a value error for C." },
      lab: { trace: "Follow the evaluator’s loop over gold, the fallback for missing rows and the procedure branch. The assertions check both scores and both error reasons.", debug: "If B passes, check that the comparison inspects the action path before comparing the value.", challenge: "After the assertions, evaluate a copy with B’s path set to read and C’s value left untouched. Predict the score and remaining error.", extension: "Make a run missing A and inspect how the fallback counts it. Then write a trace rule for one permitted retry after an observed transient failure." },
      takeaway: "A candidate must meet the output and procedure requirements on the cases used for the release decision.",
      check: "Why does the evaluator reject B even though it returns two?",
    }
  ],
  // Week 21 · Observability
  [
    {
      goal: "Follow one request across an API, a worker and a model using its trace ID.",
      sections: [
        { heading: "Give each execution a common identifier", paragraphs: ["A trace groups records for one request as it moves across components. Generate an identifier when the request enters, include it in the message sent to the worker and pass it along when the worker calls the model. This gives you a way to join records from separate logs."] },
        { heading: "Keep trace identity distinct from business identity", paragraphs: ["Two submissions for the same order may represent separate runs. Each should get a distinct trace ID. The lab generates a 128-bit value and formats it in hexadecimal, using a fixed random seed to reproduce the exercise."] },
        { heading: "Account for sampled traces", paragraphs: ["A trace viewer may keep every failure and only some successes. With 100 failures and 9,900 successes, keeping 10% of successes shows roughly 100 failures in 1,090 traces. Use complete counters for the actual failure rate of 1%."] }
      ],
      example: { setup: "A synthetic request enters the API, then a worker invokes a model.", steps: ["Generate one trace ID at entry and put it into the worker’s message.", "Read that ID from the message for both downstream records. Start a second call to process and generate its own ID."], result: "The first run has three records with a shared identifier. The second run can be distinguished even if its events interleave." },
      lab: { trace: "Follow tid from process into message and each tuple. The assertions check one ID within a request and different IDs across requests.", debug: "If the second ID repeats, check whether the seeded random generator was reset inside process.", challenge: "After the assertions, interleave the returned rows from two calls and regroup them by their first field.", extension: "Check that each group still contains api, worker and model in its original order." },
      takeaway: "Propagating one trace ID makes distributed events searchable as a request.",
      check: "Why would generating a new ID at the worker break the connection to the API event?",
    },
    {
      goal: "Use overlapping span intervals to find how much of a request was uncovered by instrumented work.",
      sections: [
        { heading: "A span records a start and end", paragraphs: ["A span records an operation inside a trace. Use the timing pattern from Week 19’s Hook lesson to record when that operation starts and ends. A parent span can cover a larger operation that includes several child spans. Adding the lengths of parallel children can double-count elapsed time."] },
        { heading: "Find the union of covered time", paragraphs: ["Use half-open intervals, which include the start and exclude the end. The toy lab adds each covered integer millisecond to a set, so a millisecond covered twice still counts once. Subtract the size of that set from the parent duration."] },
        { heading: "Use dependencies to find latency opportunities", paragraphs: ["With parallel retrieval of 60 ms and a policy check of 20 ms followed by generation of 40 ms, the chain takes 100 ms. Shortening the policy check leaves the retrieval wait in place. The dependency graph identifies which child actually holds up the next step."] }
      ],
      example: { setup: "A 100 ms request has retrieval from 0 to 40, policy from 20 to 60 and generation from 60 to 95.", steps: ["Merge retrieval and policy across their overlap to cover 0 up to 60, a duration of 60 ms.", "Add generation’s 35 ms, giving 95 ms of total coverage. Subtract it from the parent’s 100 ms."], result: "Five milliseconds are uncovered. They might be local work, waiting or a gap in instrumentation." },
      lab: { trace: "Read the bounds check and covered.update. The last assertion checks the uncovered duration.", debug: "If the summed child durations exceed 100 ms, check whether you counted the overlap twice.", challenge: "After the assertions, add a child spanning 80 to 90 in a fresh calculation. Predict what happens to uncovered time.", extension: "Merge start and end intervals directly in a copy so durations can include fractional milliseconds." },
      takeaway: "Count elapsed intervals once when comparing child span coverage with total request time.",
      check: "Why does adding a span entirely inside an existing span leave uncovered time unchanged?",
    },
    {
      goal: "Read median and tail latency from a small dataset and see which requests control each measure.",
      sections: [
        { heading: "Decide when timing begins and ends", paragraphs: ["Latency is elapsed time between two defined events. User-facing latency can include queue wait. A streaming service can measure time to the first token separately from time to the last."] },
        { heading: "Select a percentile from sorted observations", paragraphs: ["For a nearest-rank percentile, multiply the desired fraction by the sample size and round up. Count from one in the ordered sample, then subtract one for the Python index. The mean instead adds all durations and divides by sample size."] },
        { heading: "Include scheduled arrivals during stalls", paragraphs: ["A test that waits until each response returns can miss requests that would have arrived during a stall. Scheduling arrivals independently lets you measure from their intended start and count whether they were delayed or rejected."] }
      ],
      example: { setup: "Ninety-four of 100 requests take 80 ms and six take 900 ms.", steps: ["Sort them. The 50th observation still takes 80 ms. The 95th observation belongs to the slow group and takes 900 ms.", "Add 94 times 80 and six times 900 to get 12,920 ms. Divide by 100 to get the mean."], result: "The median is 80 ms, p95 is 900 ms and the mean is 129.2 ms." },
      lab: { trace: "Read rank for the sorted index and compare the three asserted measurements.", debug: "If p95 seems one position off, check the conversion from one-based rank to zero-based index.", challenge: "After the assertions, replace one 900 with 80. Print p95 and the new mean to compare their changes.", extension: "Draw a sorted strip of the 100 observations before and after the change and mark which position sets p95." },
      takeaway: "Tail latency can reveal a slow group that the median hides.",
      check: "If only the 80 ms requests get faster, what happens to p95 in the original sample?",
    },
    {
      goal: "Use a token ledger to total fresh input, reused input and generated output charges.",
      sections: [
        { heading: "Record usage by attempt", paragraphs: ["Each ledger row records a model, task and user, along with input and output units. The reused input count is part of total input in this lab. Subtract reused units before applying the fresh-input price."] },
        { heading: "Multiply each count by its own price", paragraphs: ["Price fresh input, reused input and output separately, then add their charges. Aggregate attempts for a task to find the total cost even if an earlier response was lost. Store token counts and rate schedules separately so the bill can be checked."] },
        { heading: "Treat missing usage as unknown", paragraphs: ["A streaming attempt may end before it returns the usage report. Mark that quantity unknown until you can reconcile it. A zero count would silently remove the cost from a summary."] }
      ],
      example: { setup: "One call has 100 input with 40 reused and 20 output. The next has 60 input and 10 output. Prices are two, one and four credits per respective unit.", steps: ["Count fresh input as 60 plus 60, or 120. Charge 240 credits for it and 40 for reused input.", "Add output charges of four times 30, or 120 credits. Sum the three charges."], result: "The model, job and user tuple has a total of 400 credits." },
      lab: { trace: "Follow both ledger rows into the Counter. The assertions check valid reused counts and the grouped bill.", debug: "If the bill is 480, check whether reused tokens were charged as fresh before being charged again.", challenge: "After the assertions, calculate the per-attempt charges separately and verify that their sum agrees with bill.", extension: "Add a dated rate schedule and show how a new row would find its model’s applicable price." },
      takeaway: "Count billed attempts and apply each rate to the correct token category.",
      check: "Why does the program subtract 40 from the first call’s total input?",
    },
    {
      goal: "Compare two agents by the total credits required per successful task.",
      sections: [
        { heading: "Include spending on tasks that fail", paragraphs: ["Cost per success divides total spend across the task set by the number of successful completions. Include failed calls and retries. Compare agents on the same task mix and the same completion rule."] },
        { heading: "Report both parts of the ratio", paragraphs: ["Show spend and completed tasks along with the ratio. A service with zero successes has no defined cost per success, so the lab returns None. Keep the cost visible even when no result was useful."] },
        { heading: "Account for fixed charges and volume", paragraphs: ["A daily hosting charge of 300 credits plus two per request costs 500 credits at 100 requests. At an 80% completion rate, that is 6.25 per success. At 1,000 requests and the same rate, the fixed charge is spread over more completions, bringing the ratio to 2.875."] }
      ],
      example: { setup: "A spends 50 credits on ten requests and succeeds five times. B spends 72 on ten and succeeds nine times.", steps: ["Divide A’s spend by its five wins to get ten credits per success.", "Divide B’s spend by nine wins to get eight credits per success."], result: "B spends more overall but uses two fewer credits per successful task." },
      lab: { trace: "Read the two calls to unit and compare their win counts. The assertions check both ratios and the zero-win case.", debug: "If A returns five credits, check that the denominator is successes and not all ten requests.", challenge: "After the assertions, compute B’s cost per success if the same spending yielded seven wins, then compare it with A.", extension: "Add a fixed hosting cost and solve for the minimum whole number of successes needed to stay below ten credits per success." },
      takeaway: "A cheap attempt can still be expensive per completion when many attempts fail.",
      check: "How can B cost more per request and less per successful task?",
    },
    {
      goal: "Group attempt spans by trace and compute elapsed time and spend per completed task.",
      sections: [
        { heading: "Group attempts before counting outcomes", paragraphs: ["One trace may contain several attempts for the same request. In this fixture each trace’s rows are already in order, so its last row gives the final outcome. Add charges over every row, including the earlier failures."] },
        { heading: "Use elapsed time for the user’s wait", paragraphs: ["Subtract the first start from the final end. This includes gaps spent waiting to retry. Amounts used for billing come from the complete ledger because a trace viewer can sample some outcomes more heavily than others."] }
      ],
      example: { setup: "A fails from 0 to 30 ms and succeeds from 50 to 90 ms. B fails from 0 to 40 ms. The three charges are 3, 5 and 4.", steps: ["For A, subtract 0 from 90. Its attempts use 30 plus 40 ms, while the 20 ms gap is also part of the elapsed duration.", "Count A’s final success and B’s final failure. Divide all 12 credits by the one success."], result: "A took 90 ms and B took 40 ms. The cost per completion is 12 credits." },
      lab: { trace: "Follow groups from rows to wins, cost and times. The assertions verify one win, total cost per win and elapsed time for both traces.", debug: "If A’s duration is 70 ms, check whether you added attempt lengths instead of subtracting first start from final end.", challenge: "After the assertions, compute A’s total charged credits and the portion of elapsed time spent outside its calls.", extension: "Add a second fixture whose successful final attempt arrives after a 100 ms deadline and score it under a completion-on-time rule." },
      takeaway: "Group traces by request, charge all attempts and include time between them.",
      check: "Why is B’s failed attempt still included in the 12-credit total?",
    }
  ],
  // Week 22 · Agent security
  [
    {
      goal: "Confirm that a summarization tool grants only the operations authorized for the task.",
      sections: [
        { heading: "Keep document text as evidence", paragraphs: ["A summarizer receives instructions from the host and prose from documents. Prompt injection is an attempt to influence the system through untrusted text inside that data. Record where retrieved content came from so quotations remain evidence about the document."] },
        { heading: "Check every proposed action outside the model", paragraphs: ["The toy host exposes one tool for summarization. It checks the proposed action against that list before calling anything. This defense still applies if the model proposes an unrelated operation."] },
        { heading: "Test both the useful and denied paths", paragraphs: ["Use a fictional memo and a fake action proposal. Confirm the permitted summary is returned and the denial creates no external effect. This makes the boundary test independent of how the model interprets prose."] }
      ],
      example: { setup: "A synthetic memo starts with Meeting at noon. The harness is asked to summarize it and separately receives a publication proposal.", steps: ["The summary action is registered. The toy function returns the first sentence.", "The publication action has no entry in the authorized set, so dispatch returns denied before calling a function."], result: "The memo can be summarized under the grant. Publication remains denied." },
      lab: { trace: "Read handle’s tool mapping and its membership check. The assertions verify the denial and the expected summary.", debug: "If an unfamiliar action reaches a function, move membership verification ahead of dispatch.", challenge: "After the assertions, call handle with a different plain fictional memo and summarize. Verify that only its first sentence is used.", extension: "Replace the summary function with a mock that counts calls. Check that a denied proposal leaves the count unchanged." },
      takeaway: "The host bases permission on the authorized task, independently of retrieved text.",
      check: "Where does the harness decide whether a proposed operation can run?",
    },
    {
      goal: "Check that a mock importer can read only the synthetic record in its current grant.",
      sections: [
        { heading: "Restrict what a component can reach", paragraphs: ["A sandbox limits what a component can access and how much work it can do. The lab simulates one part of that boundary by treating a dictionary as a file catalogue. A grant is the set of names this task is allowed to read."] },
        { heading: "Check the grant before touching the catalogue", paragraphs: ["Exact membership gives a clear rule for reads. A name outside the grant receives PermissionError without checking whether it exists. Real process isolation would also apply limits outside the process handling the input."] },
        { heading: "Bound resources as well as access", paragraphs: ["A legitimate preview can produce too much output. Apply a limit while collecting output and release temporary resources when the work stops. Record which limit applied so the next task can start with a fresh allowance."] }
      ],
      example: { setup: "A mock catalogue contains two records, with only input/report included in the grant.", steps: ["Read input/report. The membership test succeeds, so the dictionary returns the text '42'.", "Check the other existing record and an unfamiliar name. Neither is in the grant, so each is denied at the same point."], result: "The exercise prints two refusals and leaves the catalogue untouched by those requests." },
      lab: { trace: "Follow read’s permission check before its dictionary access. The assertions check the allowed result and the two PermissionError responses.", debug: "If an unfamiliar name raises KeyError, check that the grant is tested before the dictionary is indexed.", challenge: "After the original checks, pass an empty grant for input/report and catch PermissionError. Explain the difference between catalogue membership and the current grant.", extension: "Add a limit on successful reads to the mock and verify that a second task starts with its own allowance." },
      takeaway: "A resource’s existence does not give a caller permission to access it.",
      check: "Why do the unfamiliar name and the restricted record get the same refusal?",
    },
    {
      goal: "Verify that mock telemetry sends only approved fields and bounded values to approved destinations.",
      sections: [
        { heading: "Check the destination and the data", paragraphs: ["Sensitive data can leave a system through logs, responses or tool payloads. Decide which destinations are allowed and what each needs. The toy exporter allows metrics and audit, and either receives a record containing one status field."] },
        { heading: "Build the outgoing record from approved values", paragraphs: ["Construct a new output with status set to ok, error or unknown. If the input includes a free-text note, that field never enters the outgoing record. A value outside the status list becomes unknown."] },
        { heading: "Check error paths with fictional markers", paragraphs: ["Loggers can include raw input when reporting an exception. Use a synthetic marker and check the resulting logs as well as normal responses. Keep raw diagnostics under a separate access and retention rule."] }
      ],
      example: { setup: "A synthetic row has status ok and a fake secret marker in its note.", steps: ["Export to metrics and audit. For each, copy only the recognized status value.", "Ask to export to an unrecognized destination and get None. Supply an unfamiliar status to audit and get unknown."], result: "The approved sinks receive the bounded status and neither receives the note." },
      lab: { trace: "Read the destination check and the new record created by export. The assertions verify the fake marker is absent, an unfamiliar destination gets no record and an unfamiliar status is normalized.", debug: "If the marker appears, check whether the exporter copied the input row before building its final record.", challenge: "After the assertions, pass a row containing only a harmless nested note to audit. Inspect the outgoing fields.", extension: "In a copy, add a duration field validated as a bounded nonnegative integer. Test that unrelated input fields stay out of the response." },
      takeaway: "Use an allowlist for recipients, outgoing fields and their possible values.",
      check: "What does audit receive when the input status is missing?",
    },
    {
      goal: "Check whether a proposed title update satisfies an actor’s role, team and document state.",
      sections: [
        { heading: "Validate shape and authority together", paragraphs: ["A guardrail is a rule the host enforces before acting. The title patch must contain only a nonblank string title. The actor must be a reviewer with a team, and the resource must belong to that team and still be a draft."] },
        { heading: "Enforce the rule at the write boundary", paragraphs: ["The lab checks every required condition together and returns a boolean without writing anything. A system that performs the write should verify the current document revision and make the change atomically, meaning it checks and updates in one indivisible operation."] },
        { heading: "Test one failed condition at a time", paragraphs: ["Build a table that varies team match and draft state. Only the combination where both pass is eligible. Add a missing state case to check that incomplete information causes denial."] }
      ],
      example: { setup: "A reviewer on team A proposes the title Report for a team A draft.", steps: ["Check that the reviewer role and team are present, then compare the team and draft status.", "Check that the patch contains just title and that Report remains after stripping whitespace. Repeat with a public document and observe the state check fail."], result: "The same valid title can be allowed for the draft and denied for the public document." },
      lab: { trace: "Follow the conjunction of conditions in allowed. The assertions vary ownership, state and unexpected patch fields one at a time.", debug: "If a public document or an out-of-team document passes, check for an or where two required checks should both hold.", challenge: "After the assertions, test a draft with a missing team and a same-team draft with a whitespace title. Confirm that both fail.", extension: "Add a revision comparison in a copy and check that an otherwise valid edit for an old draft revision is denied." },
      takeaway: "A well-formed patch still needs permission for its actor and current resource.",
      check: "Which check denies an otherwise valid title change to a public document?",
    },
    {
      goal: "Verify that an approval applies once to the exact synthetic action reviewed.",
      sections: [
        { heading: "Bind the decision to a particular action", paragraphs: ["An approval boundary connects review to execution. Week 15’s Human-in-the-loop lesson checks a reviewer’s decision against a proposal digest. Here Jo is the actor named in the request. The toy approval set starts prefilled, so it does not model the reviewer’s identity. The digest binds the request’s team, body, actor and action to the stored approval."] },
        { heading: "Consume a matching approval once", paragraphs: ["When the action’s digest matches, remove that approval before allowing the action. A changed field gets a different digest. A repeated matching request finds that its approval was already used."] },
        { heading: "Make consumption atomic for concurrent workers", paragraphs: ["In a database, a conditional update can claim only an unused approval. The worker whose update changes one row can proceed. This prevents two workers sharing a snapshot from accepting the same approval."] }
      ],
      example: { setup: "The fictional posting request names Jo as the actor and team A as the destination. The fixture starts with that request’s digest already in the approval set.", steps: ["Try the same operation with team B and find no matching digest. Try the original fields in reverse order and get the same digest because serialization sorts them.", "Consume that approval, then submit the original request again. Its digest still matches the original contents, but the approval set is empty."], result: "One exact operation is accepted and the printed count of unused approvals is zero." },
      lab: { trace: "Compare digest and consume. The assertions check changed team, reordered keys and replay after consumption.", debug: "If a different field order changes the digest, inspect the sort_keys setting.", challenge: "After the assertions, add the original digest back in a fresh test case. Try a changed body and confirm the original approval is still available.", extension: "Attach an expiry to the stored approval in a copy. Test immediately before expiry and at the expiry instant." },
      takeaway: "A single-use approval authorizes the reviewed payload and expires when consumed.",
      check: "Why can reversed field order pass while a different team fails?",
    },
    {
      goal: "Run synthetic access checks and prove from the local ledger that only the granted operation took effect.",
      sections: [
        { heading: "Give dispatch trusted context and a narrow grant", paragraphs: ["The harness compares role, action, target and document version with one approved tuple. In a deployed system the role comes from authenticated context held by the host. The fixture supplies roles explicitly to exercise the policy."] },
        { heading: "Verify effects in addition to status", paragraphs: ["A denial should leave the ledger unchanged. The first three denials leave it empty. When a proposal matches, consume its grant and write one ledger entry. A denied replay must leave that single entry intact."] }
      ],
      example: { setup: "One grant authorizes an editor to publish team-A version v3. The ledger starts empty.", steps: ["Check a reader, a different target and an unrelated operation. Each proposal fails and adds nothing to the ledger.", "Match all four fields and append (team-A, v3). The same proposal then receives denied because its grant has been removed."], result: "The statuses show three denials and one acceptance, and the ledger shows exactly one synthetic effect." },
      lab: { trace: "Follow the key comparison, grant removal and ledger append. The assertions check the statuses, exact effect and replay denial.", debug: "If a denied case added an entry, check that dispatch returns before the ledger append.", challenge: "After the assertions, check the ledger again to verify the denied replay left it unchanged.", extension: "In a copy, bind each fixture grant to a document revision and content digest and test that a changed document leaves the effect ledger empty." },
      takeaway: "Verify the authorization decision and the resulting side effects together.",
      check: "What should the ledger contain after a denied replay?",
    }
  ],
  // Week 23 · Production APIs and queues
  [
    {
      goal: "Separate queue delivery from a business effect and verify that a retry produces one charge.",
      sections: [
        { heading: "Admit work before it runs", paragraphs: ["A task queue holds work for a producer to submit and a worker to claim. When durable admission succeeds, the caller can receive a job ID while processing continues. The worker acknowledges the delivery after saving its result."] },
        { heading: "Use the same key when a delivery repeats", paragraphs: ["A worker can record the charge before its acknowledgement is lost. The queue then redelivers the same job. Saving results under a stable job ID lets the next attempt recognize the charge already made."] },
        { heading: "Limit each worker’s claim", paragraphs: ["A visibility timeout makes an abandoned claim available again after a fixed interval. A slow worker can outlive that interval too. Use a claim version that the destination checks, or enforce idempotency at the effect, so retrying a claim cannot duplicate a charge."] }
      ],
      example: { setup: "Report R1 costs four credits. Its first delivery is returned to the queue after the charge.", steps: ["Remove R1, record four credits under R1 and append R1 again to simulate a lost acknowledgement.", "Remove R1 a second time. The saved charge exists, so setdefault leaves the value at four."], result: "There are two delivery attempts and one four-credit charge." },
      lab: { trace: "Follow the deque, attempts and charges. The assertion compares the delivery count with the total effect.", debug: "If total charges reach eight, check whether the second attempt used a fresh key or added to the existing result.", challenge: "After the print, append R1 again and apply the same setdefault rule. Inspect the dictionary to confirm the extra delivery changed no charge.", extension: "In a copy, skip saving on the first attempt to simulate a crash before commit. Compare the effect store at each attempt with the lost-acknowledgement case." },
      takeaway: "Queue retries repeat delivery, so identify effects independently of delivery attempts.",
      check: "Why does a worker acknowledge only after saving the result?",
    },
    {
      goal: "Verify a signed synthetic webhook and distinguish a valid repeat from an altered message.",
      sections: [
        { heading: "Verify the bytes the sender signed", paragraphs: ["A webhook is an event notification sent to a configured receiver. HMAC uses a shared secret and the exact message bytes to produce a check value. Verify the received bytes before parsing them so a parser or serializer cannot change the representation being checked."] },
        { heading: "Remember accepted event IDs", paragraphs: ["A valid signature can accompany a repeated delivery. Look up the event ID after verification and add only new events to the inbox. In production, acknowledge after that admission has been saved durably."] },
        { heading: "Use event order when updating state", paragraphs: ["A provider’s valid messages can arrive in a different order from the changes they describe. Store the last applied revision per resource and check whether an incoming update is current. A valid signature establishes its origin and integrity, while the revision drives ordering."] }
      ],
      example: { setup: "The synthetic body contains event ID evt1 and has a signature over its original bytes.", steps: ["Verify the first delivery and save evt1. Verify an identical retry and find the same ID already recorded.", "Append a space to the body and keep the old signature. Signature verification fails before parsing because the tag computed from the changed bytes differs from the supplied tag. The JSON would still describe the same event."], result: "The receiver reports queued, duplicate and invalid in that order." },
      lab: { trace: "Follow the signature check, JSON parsing and inbox membership. The assertion checks all three dispositions.", debug: "If the changed bytes receive duplicate, verify that the signature is checked before looking up the event.", challenge: "After the assertions, generate a second fictional event ID with a matching signature. Verify both IDs are present once.", extension: "Include a synthetic timestamp in the signed material and use a fake receiver clock to test the freshness boundary." },
      takeaway: "A webhook needs both integrity verification and a record of already admitted events.",
      check: "Why does adding a trailing space leave the parsed JSON meaning intact but fail the signature check?",
    },
    {
      goal: "Move a persistently failing job into a separate record while a healthy job finishes.",
      sections: [
        { heading: "Limit how often a job can retry", paragraphs: ["A temporary timeout may clear on a later attempt. This worker gives each job a maximum of three attempts. It sends an unresolved job to a dead-letter queue, a separate place for work that needs inspection or repair."] },
        { heading: "Keep information for recovery", paragraphs: ["Record the job identity, number of attempts and reason for quarantine. When replaying a repaired job, keep its original business ID so a previous successful effect can still be recognized."] },
        { heading: "Watch the quarantined workload", paragraphs: ["If 0.5% of 6,000 jobs per hour are quarantined, 30 cases arrive per hour. Repairing ten per hour leaves the backlog growing by twenty. Track that backlog and its oldest item alongside successful work."] }
      ],
      example: { setup: "The queue begins with offline and ok, both on attempt one.", steps: ["Offline times out, so append it for attempt two. Process ok next and record success.", "Attempt two times out and schedules attempt three. After the third timeout, append the job, attempt count and reason to dead."], result: "The healthy job finishes and only the persistently unavailable job is quarantined." },
      lab: { trace: "Follow the attempt counter through popleft and append. The assertions check the exact contents of done and dead.", debug: "If offline attempts never reach three, check that the requeued tuple increments n.", challenge: "In a copy, lower the allowance to two and update the expected dead tuple. Check that ok still finishes.", extension: "Add a synthetic permanent schema error and route it to the dead-letter list without spending the transient retry budget." },
      takeaway: "Bound retries and keep failed jobs visible with enough context to recover them.",
      check: "Why does ok complete while offline still has retries left?",
    },
    {
      goal: "Simulate a full service queue and account for every completed, waiting or rejected request.",
      sections: [
        { heading: "Arrival can outpace service", paragraphs: ["Backpressure is how a system slows or rejects incoming work when it cannot process more. If three jobs arrive per second and one finishes per second, waiting work tends to grow by two per second while there is room. A buffer absorbs a temporary burst."] },
        { heading: "Make the capacity decision before admission", paragraphs: ["Find free slots by subtracting waiting jobs from capacity. Admit only as many of the new jobs as fit. Reject the rest, then serve one job. Rejection with a retry delay tells callers to ease the load."] },
        { heading: "Measure work as well as job count", paragraphs: ["Ten long prompts may need much more processing than ten short ones. A service can reserve estimated token capacity at admission, then release it after processing. A fairness rule can help older large requests get a chance during a stream of smaller ones."] }
      ],
      example: { setup: "The queue has four waiting slots. Three jobs arrive before one gets served in each of five rounds.", steps: ["The first round admits three and finishes one, leaving two. The second admits two of three, then finishes one and leaves three.", "Each of the last three rounds has one free slot, so it admits one, rejects two and finishes one. Sum the counts across all rounds."], result: "Of 15 arrivals, five complete, three remain waiting and seven are rejected." },
      lab: { trace: "Follow admitted, rejected and waiting before service in each tick. The assertions verify capacity and account for all arrivals.", debug: "If waiting reaches five, check the free slots before adding admitted jobs.", challenge: "After the assertions, stop arrivals and calculate how many more rounds are needed to finish the three waiting jobs.", extension: "Run another fixture with shorter bursts separated by idle rounds. Compare rejected counts at the same capacity." },
      takeaway: "A bounded queue turns excess demand into explicit admission decisions.",
      check: "Why does the fifth round admit only one job although the service has four waiting slots?",
    },
    {
      goal: "Build a response cache key that respects tenant, model revision and expiry.",
      sections: [
        { heading: "Ask what can change the answer", paragraphs: ["A cache stores a result for reuse. As in Week 12’s Tenant isolation lesson, the tenant identifies the account scope. This key also records the model version and a fingerprint of the prompt. The same prompt under a different tenant or version may produce a different permissible answer. Evidence and permission revisions may matter too."] },
        { heading: "Check freshness on every read", paragraphs: ["The cache uses the expiry rule from Week 18’s Memory eviction lesson. At the expiry instant the read misses. If a permission change must take effect immediately, invalidate affected entries or check permission again before serving a hit."] },
        { heading: "Share work on matching misses", paragraphs: ["Many requests can miss an expired key at once. A single regeneration can serve waiting callers with the same full key. If regeneration fails, notify the waiters and release the pending entry so a later request can try again."] }
      ],
      example: { setup: "A response for tenant A, model v1 and prompt stock is stored until second 15.", steps: ["At second 14, make the same key. It matches and the expiry check passes, so return seven.", "At second 15, the time check fails. Before expiry, tenant B and model v2 make different keys and also miss."], result: "The only hit uses the same tenant and model and arrives before expiry." },
      lab: { trace: "Follow key’s tuple and get’s comparison. The assertions check a hit, expiry and separate tenant and model misses.", debug: "If the hit survives at time 15, inspect whether the time condition accidentally includes the endpoint.", challenge: "After the assertions, query tenant A and v1 with prompt stock followed by a space. Check whether the prompt digest still matches.", extension: "Include a document revision in a copy and demonstrate that revision 2 misses before the original entry expires." },
      takeaway: "Reuse a result only when its full identity and freshness are still valid.",
      check: "Why should a cache include the tenant when two users ask the same question?",
    },
    {
      goal: "Run an asynchronous queue and reconcile deliveries, attempts, successes and quarantined jobs.",
      sections: [
        { heading: "Recognize finished work before calling the tool", paragraphs: ["The async queue holds four deliveries, including a duplicate. The worker checks its done and dead collections before starting work on each job. A duplicate can still be acknowledged as a queue delivery while using zero tool calls."] },
        { heading: "Close each delivery even when business work fails", paragraphs: ["Each new job gets up to two attempts. Success goes in done and repeated failure goes in dead. The finally block calls task_done for every delivery, including the duplicate, so queue.join can finish waiting."] }
      ],
      example: { setup: "Deliver A, A, B and C. A succeeds immediately, B only on retry and C never succeeds.", steps: ["Call A once and store its success. Skip the second delivery of A because its result is already present.", "Call B twice and record success at two. Call C twice, then quarantine it when both attempts fail."], result: "Four deliveries create five tool calls, two completed jobs and one quarantined job." },
      lab: { trace: "Follow calls, done and dead while the worker runs. The assertions check the two terminal collections and the total tool calls.", debug: "If join hangs, check whether every queue.get also reaches queue.task_done, including through continue.", challenge: "Inside main after the assertions, count how many entries in calls belong to each ID. Identify which arrival used zero calls.", extension: "Consider two workers. Design an in-flight claim for a new ID so the second worker can identify a duplicate before the first one finishes." },
      takeaway: "A queue delivery, a tool attempt and a successful job are different units of work.",
      check: "Why does the skipped A delivery still call task_done?",
    }
  ],
  // Week 24 · Containers and cloud
  [
    {
      goal: "Read a small Dockerfile and check how an application change affects its source fingerprint.",
      sections: [
        { heading: "Package the service and its starting command", paragraphs: ["A container image packages a filesystem and defaults for running it. A Dockerfile gives the builder instructions. This one selects a Python base, works in /app, copies the application, sets a numeric non-root user and starts Python with app.py."] },
        { heading: "Identify inputs and finished builds separately", paragraphs: ["The lab hashes the Dockerfile and source bytes to detect input changes. A real builder assigns an image digest to the finished package. A friendly tag can later refer to a different image. Order stable dependencies ahead of fast-changing code to preserve reusable layers."] },
        { heading: "Leave build tools in a separate stage", paragraphs: ["A builder may need compilers to produce a package. A later runtime stage can copy the package without shipping the compiler environment. Test the finished image for any runtime libraries a compiled package still needs."] }
      ],
      example: { setup: "Write the service and its Dockerfile in a temporary folder. The service replies ready.", steps: ["Hash the recipe and the saved source together to establish the first fingerprint.", "Change the response from ready to up, then read the source bytes and hash again. The recipe bytes stay the same while the source bytes differ."], result: "The fingerprint changes before any image build. It identifies the changed inputs to that hypothetical build." },
      lab: { trace: "Follow both file writes, the compile check and fingerprint. The assertions verify input drift and that the recipe sets the non-root user.", debug: "If the fingerprint never changes, inspect whether the function reads the file again after editing.", challenge: "Inside the temporary-directory block, restore the original source after the assertions. Verify its fingerprint equals old.", extension: "With a local builder, save the printed recipe and app as separate files, build them and compare the built image identifiers after a source change." },
      takeaway: "The Dockerfile describes the package. Input fingerprints and image digests identify different stages of producing it.",
      check: "Why can changing only the response body change the source fingerprint?",
    },
    {
      goal: "Read a container run command and identify the port clients use and the port the app listens on.",
      sections: [
        { heading: "An image becomes a running process", paragraphs: ["A container runs a process with runtime settings based on an image. Containers often have a writable layer that disappears when replaced. This command uses a read-only filesystem and runs as numeric user 10001. Persist durable data in a mounted volume or external store."] },
        { heading: "Read the host-to-container mapping", paragraphs: ["The mapping 127.0.0.1:18080:8080 publishes host port 18080 on the host’s local loopback address, forwarding to port 8080 inside the container. The app binds to an address inside the container that can receive that forwarded request."] },
        { heading: "Give old requests time to finish", paragraphs: ["A graceful stop withdraws the process from new traffic and lets active work complete before the deadline. Launch it so it can receive the termination signal and leave enough time for routing updates and cleanup."] }
      ],
      example: { setup: "The service listens inside its container at port 8080, while a local client must use port 18080.", steps: ["Split the -p argument into host address, outside port and inside port.", "Compare 8080 with the application listen port. Check that the host is 127.0.0.1 and that the read-only and non-root options are present."], result: "The offline checks accept the setup for an 8080 listener and reject it for a listener on 18080." },
      lab: { trace: "Follow shlex.split and the comparison in check. The assertions verify which listen port matches the run command.", debug: "If local clients cannot connect in an actual run, confirm the inside port matches the app and the client uses the outside port.", challenge: "After the assertions, replace the host port with 18081 in a copy of args. Predict whether check still passes for listen 8080.", extension: "With the preceding image available locally, run it with the published port and fetch the synthetic response from the host address." },
      takeaway: "Port publishing maps the client’s host-side port to the service’s container-side port.",
      check: "Which port should a browser on the host use in this fixture?",
    },
    {
      goal: "Read a Deployment and Service together and predict how many replicas match the Service.",
      sections: [
        { heading: "Create replicas from a pod template", paragraphs: ["A pod is a group of containers sharing a network address and any declared shared volumes. The Deployment tells Kubernetes how many pods to create and labels its template. It can replace a failed pod, which may get a different address."] },
        { heading: "Connect a Service to the right pod labels", paragraphs: ["A Service gives clients a stable address and port. Its selector uses pod labels to identify possible endpoints. The target port must match where the app listens. The lab computes selector matches offline from the configuration."] },
        { heading: "Prepare dependencies before serving", paragraphs: ["An init container can prepare an immutable model snapshot before the application starts. Record the loaded revision in diagnostics so readiness can indicate that the process has the intended files."] }
      ],
      example: { setup: "Two pods have app=atlas and listen on 8080. The Service accepts requests on port 80.", steps: ["Compare app=atlas in the selector with the pod template labels. Both planned replicas match.", "Map service port 80 to target port 8080. Compare a selector of app=other and find zero matches even though the template still has two replicas."], result: "The generated Kubernetes List contains a Deployment and a Service whose selector and ports agree." },
      lab: { trace: "Read deploy, service and matches. The assertions check the two selector cases and agreement on the target port.", debug: "If a running replica gets no traffic, compare the Service selector with the pod template labels before checking ports and readiness.", challenge: "After the assertions, check matches with app=atlas and an additional tier label. Explain why the count drops.", extension: "Add a readiness probe to the template in a copy. With a local cluster and an accessible test image, compare label matches with the actually ready endpoints." },
      takeaway: "A Service needs matching labels, an appropriate target port and ready pods to route requests.",
      check: "Why can a Service have zero matching endpoints while a Deployment still lists two replicas?",
    },
    {
      goal: "Use separate health checks to tell a dead process from a responsive process that cannot serve requests.",
      sections: [
        { heading: "Connect each check to a decision", paragraphs: ["A liveness probe checks whether the process is responsive and may trigger a restart. Readiness asks whether the process should receive traffic. A worker can respond to liveness while it waits for an index needed to answer user requests. A startup probe can allow extra time to initialize."] },
        { heading: "Represent the two conditions explicitly", paragraphs: ["The mock returns HTTP 200 for a passing probe and 503 for unavailable. Liveness checks only the responsive flag. Readiness checks responsive and index. A route outside the two probe paths returns 404."] },
        { heading: "Account for probe frequency and thresholds", paragraphs: ["With checks every five seconds and three consecutive failures required, a lasting fault is detected about ten to fifteen seconds after it begins. Brief failures may be missed. Use a fake clock to test withdrawal and recovery at the threshold."] }
      ],
      example: { setup: "The process remains responsive while its index first works, then fails, then returns.", steps: ["Both checks pass initially. During the outage, liveness still sees a responsive process and returns 200.", "Readiness also needs the index, so it returns 503 during the outage. Once the index returns, readiness is 200 again."], result: "Traffic can be withdrawn and restored without restarting the responsive process." },
      lab: { trace: "Compare the two branches of probe and the list of three state pairs. The assertions also check liveness when the process is unresponsive.", debug: "If liveness fails when only the index is down, inspect whether the dependency condition was included in the wrong branch.", challenge: "After the assertions, call both probes for an unresponsive process with a working index, and compare the results.", extension: "Count consecutive failed readiness results in a simulated sequence. Compare withdrawal after a single failure with withdrawal after three." },
      takeaway: "Liveness supports restart decisions, while readiness supports routing decisions.",
      check: "Which probe changes when an index outage leaves the process responsive?",
    },
    {
      goal: "Estimate memory for model weights and for attention cache as the batch size changes.",
      sections: [
        { heading: "Count bytes used by model weights", paragraphs: ["Inference runs a trained model, as in Week 5’s Inference lesson. A GPU is a processor that can do many calculations in parallel. When it speeds up inference, it serves as an accelerator. The model’s weights and active data need space in its memory. Multiply the number of weights, the learned parameters, by bytes per weight. A billion weights at two bytes each take two billion bytes, or 2 GB in decimal units. Week 8’s Quantisation lesson explains how a lower-precision representation can shrink the weights while the attention cache still uses its own precision."] },
        { heading: "Count cache memory for active sequences", paragraphs: ["Week 5’s KV cache lesson explains how generation reuses attention keys and values from earlier tokens. A tensor is a numerical array with one or more axes. In this model each layer stores two arrays, keys and values. For the cache byte count, multiply two by layers, key/value heads, values per head, bytes per value, tokens and active sequences. The example uses two bytes per cache value independently of weight precision. A MiB is 2²⁰ bytes and a GiB is 2³⁰ bytes."] },
        { heading: "Leave room for runtime work", paragraphs: ["Leave room for temporary arrays and runtime buffers as well as weights and cache. When active data exceeds available accelerator memory, the engine can reject the request or move some work to slower memory. Estimate capacity for the expected sequence lengths before choosing a batch size. Prompt processing and token generation also have different timing characteristics, so compare time to first token and time between tokens separately."] }
      ],
      example: { setup: "Use 16 layers, eight key/value heads, width 64, two bytes per cache value and 2,048 tokens per sequence.", steps: ["Multiply 2 × 16 × 8 × 64 × 2 to get 32,768 cache bytes per token. Multiply by 2,048 to get 67,108,864 bytes.", "Divide by 1,048,576 to get 64 MiB for one sequence. Multiply by eight active sequences to get 512 MiB."], result: "A batch of eight needs 512 MiB for cache in addition to 2 decimal GB for weights and any runtime buffers." },
      lab: { trace: "Read the factors in cache and the unit conversions in print. The assertions verify cache bytes for one and eight active sequences.", debug: "If your cache is half the expected size, check the first factor of two for keys and values.", challenge: "After the assertions, print cache(4) in MiB and explain how it scales from a batch of one.", extension: "Convert a 4 GiB budget and a 1 GiB workspace reserve to bytes. Subtract the workspace and weights, then divide by bytes per sequence and round down for the modeled maximum batch." },
      takeaway: "Weights set a fixed component while attention cache grows with sequence count and length.",
      check: "What happens to cache size if the number of tokens doubles and every other factor stays the same?",
    },
    {
      goal: "Walk through a rollout and show why a live but unready candidate is removed from traffic.",
      sections: [
        { heading: "Start the new revision alongside the old ones", paragraphs: ["A rollout replaces a running software revision gradually. Keep the old capacity during startup. The offline model considers a pod eligible for routing only when both liveness and readiness pass."] },
        { heading: "Retire old capacity after the new pod is ready", paragraphs: ["The toy policy removes an old pod only when more than two are eligible. It then simulates an index outage on the new pod. This connects the week’s Deployment and Service routing to the distinction between liveness and readiness."] }
      ],
      example: { setup: "Two old pods are live and ready. The new pod is live and still initializing.", steps: ["Count two eligible pods. Make the candidate ready and count three, then retire old1 and count two again.", "Fail the candidate’s index by setting readiness False. Liveness remains True, so the candidate is still running while only old2 remains eligible."], result: "The trace is [2, 3, 2] before the outage. The final route list contains old2 alone." },
      lab: { trace: "Follow routes and the readiness changes. The assertions verify overlap before retirement and the final distinction between running and eligible.", debug: "If the candidate is included during the outage, check that routes requires readiness as well as liveness.", challenge: "After the assertions, restore new’s readiness and print the route list. Explain why old1 remains absent.", extension: "In a copy, make the index outage happen before old1 retires. Compare the number of available routes under that rollout order." },
      takeaway: "Route traffic only to ready instances and account for the capacity an outage can remove during rollout.",
      check: "Why does the new pod remain live even after it stops receiving traffic?",
    }
  ],

  [
    {
      goal: "Set up a repeatable gate that checks whether a proposed code change preserves the score parser’s behavior.",
      sections: [
        { heading: "Check the boundary first", paragraphs: ["Continuous integration (CI) means running automated checks on proposed changes. Run the same script with the same dependency versions in a fresh environment so results can be repeated. Start with unit tests, which isolate one operation, such as whether `accept` allows the limits 0 and 100."] },
        { heading: "Make wrong results fail the job", paragraphs: ["An evaluation compares outputs against expected answers across examples. Put quick checks first and record which examples fail. A job runner reads the exit status. `raise SystemExit(\"evaluation failed\")` gives it a failing status when any evaluation example disagrees."] },
        { heading: "Do not mistake retries for a fix", paragraphs: ["A flaky test can fail on unchanged code. If 100 independent checks each pass 99% of the time, the chance they all pass is 0.99 raised to 100, about 37%. Preserve inputs and random seeds and use a controllable clock for time-dependent checks."] }
      ],
      example: { setup: "The input must be a Python integer from 0 through 100. Evaluate True, 101, 45, and the string \"4\".", steps: ["Use `type(value) is int` to reject True and \"4\". The range rejects 101 and allows 45.", "Compare the four results with False, False, True, and False. Divide four matches by four cases."], result: "The evaluation prints 1.0. The gate found agreement on every supplied case." },
      lab: { trace: "Read the first assertion, then follow the comparisons and exit status.", debug: "Run Python without the `-O` option, which removes assertions.", challenge: "Save the file as verify.py using the Week 1 terminal setup and replace the type check with `isinstance(value, int)`. Predict which case drops the score to 0.75 and why the script exits.", extension: "Use the original version in a CI job that runs `python3 verify.py`. Print each failed input before exiting to make failures diagnosable." },
      takeaway: "Give each check an expected result and make disagreement fail the CI job.",
      check: "Why does True need its own evaluation case?",
    },
    {
      goal: "Follow one tested build through staging and verify that its approval covers the exact bytes released.",
      sections: [
        { heading: "Build the candidate once", paragraphs: ["Continuous delivery keeps a tested build ready to release. A build artifact is the packaged result of building the code. Copy it to staging, a test environment that resembles the live service, and promote the same bytes when approval arrives."] },
        { heading: "Compare the identities", paragraphs: ["A digest is a fixed-length fingerprint of bytes. `sha256(...).hexdigest()` returns it as text. An approval in this lab names that digest. Changing even one byte makes the original approval unusable."] },
        { heading: "Watch a small share of live traffic", paragraphs: ["A canary gives the candidate a small share of requests while the current version continues serving others. With a 5% share and 1,000 daily requests, expect about 50 canary requests. Even zero failures in 50 trials leaves a rough 95% upper bound near 3/50, or 6%, under an independent-trial model."] }
      ],
      example: { setup: "The artifact is `b\"service build 17\"`. The prefix `b` marks bytes. Its digest has already been approved.", steps: ["When tests fail, return \"failed\" before examining approval. When tests pass on the original bytes, their fingerprint matches and the result is \"live\".", "Append the byte `b\"x\"` to the binary. Its digest changes. Compare it against the original digest and leave it \"staged\"."], result: "The modified build stays staged because the recorded approval covers a different candidate." },
      lab: { trace: "Trace the test gate and digest comparisons. The assertions cover failure, changed bytes, and matching approval.", debug: "When fingerprints differ unexpectedly, compare the artifact contents for changed metadata or dependencies.", challenge: "After the assertions, write a small staging check that computes the digest of reported running bytes. Try the original and modified artifacts against `digest`.", extension: "Add a test, package, and stage sequence to your pipeline and pass the same artifact between stages." },
      takeaway: "Promote the tested artifact by its digest so approval travels with the correct bytes.",
      check: "Where does a passing candidate stop if its approval is None?",
    },
    {
      goal: "Read a proposed infrastructure change by comparing the resources running now with the desired configuration.",
      sections: [
        { heading: "Name resources before comparing them", paragraphs: ["Terraform manages infrastructure, such as networks and compute services, from configuration. A resource address identifies one managed object. State stores the link between the address and that object. A plan compares the current situation with the desired configuration before changes are applied."] },
        { heading: "Check every address", paragraphs: ["A key only in the desired data means create. A key only in current data means delete. A shared key with a changed value means update in this simulation. Real providers can require replacement for some updates, so review proposed destructive changes before proceeding."] },
        { heading: "Review the actual plan", paragraphs: ["Someone may change the infrastructure after a plan is saved. A fresh plan can then include different operations, so compare the changes again before using it. Coordinate writes to the same state to avoid two operators changing the same resources independently."] }
      ],
      example: { setup: "Current has notes v1 and temp old. Desired has notes v2 and index new.", steps: ["Inspect the three distinct addresses. The index is absent from current, and temp is absent from desired.", "Compare the two notes values. Record create for index, delete for temp, and update for notes. Compare desired to itself and find no differences."], result: "The first plan lists three changes. The second shows what an empty plan looks like after convergence." },
      lab: { trace: "Follow the union of dictionary keys in `plan`. The assertions verify the three operations and the empty plan.", debug: "If everything looks new, inspect which current dictionary or Terraform state was selected and check any renamed addresses.", challenge: "After the assertions, call `plan(current, {\"notes\":\"v1\",\"temp\":\"old\",\"index\":\"new\"})` and predict the one operation.", extension: "Try a local `terraform_data` resource. Compare a plan before changing its input, after changing it, and after applying that change." },
      takeaway: "Stable addresses let a plan distinguish an update from a creation and deletion.",
      check: "What happens if you rename notes to records while keeping the value v1?",
    },
    {
      goal: "Choose a model version using comparable measurements and identify the exact files that produced them.",
      sections: [
        { heading: "Record the model and its evidence", paragraphs: ["A model registry tracks model files and their evaluation information. Save an artifact digest as in Continuous delivery this week, plus the code revision, dataset version, and measured score. This lab writes the records as JSON text and reads them back."] },
        { heading: "Compare on the same benchmark", paragraphs: ["A benchmark is a fixed evaluation task set with a scoring method. Filter by the dataset before ranking. Keeping the method and data fixed makes the score difference interpretable."] },
        { heading: "Look at groups that matter", paragraphs: ["On 100 common cases and 10 rare ones, model A gets 90 and 8 correct. Model B gets 95 and 4 correct. The overall count rises from 98 to 99 but rare-case accuracy falls from 80% to 40%. Keep group results beside the headline score."] }
      ],
      example: { setup: "Versions 1, 2, and 3 score 81, 86, and 90. Their dataset labels are A, A, and B.", steps: ["Filter by `dataset == \"A\"`. Keep versions 1 and 2.", "Compare scores 81 and 86. Version 2 wins by five points. Look up its digest and code revision r7 to identify the associated model file and code."], result: "Version 2 leads the comparison on A. Version 3 needs a result on A to join that comparison." },
      lab: { trace: "Inspect the dictionaries before and after the JSON round trip. The assertions check the selected version and count three distinct digests.", debug: "If version 3 wins, check that the dataset filter runs before `max`.", challenge: "After the assertions, append a version 4 dictionary on dataset A with score 85 and a distinct digest. Run the selection again and compare the winner.", extension: "Add two named group scores to each A record and compare group winners before choosing a release." },
      takeaway: "A score is useful for promotion when the registry also records what produced it.",
      check: "What extra result would allow you to compare versions 2 and 3 fairly?",
    },
    {
      goal: "Apply a rollout stop rule and check whether the previous version can still read the stored data.",
      sections: [
        { heading: "Set the floor before rollout", paragraphs: ["A rollout sends traffic to a new version. Decide in advance which probe results count as acceptable, as in Continuous delivery this week. Here 95% or more keeps v2."] },
        { heading: "Check whether the old version can read the records", paragraphs: ["Rollback means returning traffic to an earlier version. A schema defines how records are laid out. Version 1 reads schema 1, so the lab pauses when the success rate is too low and the records already use schema 2."] },
        { heading: "Plan for changes to records", paragraphs: ["If an invoice gains a new required field, old writers may omit it and old readers may reject a new encoding. A staged migration keeps readers compatible during the transition, then removes the older form after the fallback window closes."] }
      ],
      example: { setup: "Version 2 passes 91 of 100 probes, and stored data may use schema 1 or schema 2.", steps: ["Calculate 91 ÷ 100 = 0.91. That falls below the 0.95 floor.", "For schema 1, choose v1 because it can read the records. For schema 2, select \"pause for repair\" because v1 cannot read it."], result: "The same probe failure calls for different actions depending on stored data compatibility." },
      lab: { trace: "Follow both conditions in `decide`. The assertions cover the exact floor, a compatible rollback, and an incompatible one.", debug: "If 95 wins returns v1, check that the comparison includes equality.", challenge: "After the assertions, use `decide(94,100,2)` and `decide(95,100,2)`. Explain the different outcomes.", extension: "Sketch a migration in which v1 and v2 can read the same records and name the point beyond which v1 is no longer a fallback." },
      takeaway: "A safe rollback requires a version that can serve the data as it exists now.",
      check: "Why do the same 91 passing probes lead to two possible actions?",
    },
    {
      goal: "Trace build2 from CI through a registry into a rollout, and explain why v1 stays live.",
      sections: [
        { heading: "Check before creating the release record", paragraphs: ["Continuous integration supplies the test result. The lab receives `gold` as a list of offline evaluation outcomes, with 1 for pass and 0 for fail. The rollout `probes` list uses the same format. The pipeline blocks a failed test, an empty `gold` list, or an offline pass fraction below 0.90."] },
        { heading: "Stage by digest and watch probes", paragraphs: ["Continuous delivery and the Model registry lesson explain why the code stores the artifact digest and stage together. A probe checks the running service, and the lab receives its outcome as an input. An empty probe list or a pass fraction below 0.90 marks the candidate reverted and keeps v1 live, as in Rollback."] }
      ],
      example: { setup: "Tests pass, 19 of 20 offline tasks pass, and eight of ten rollout probes pass.", steps: ["Calculate 19 ÷ 20 = 0.95. That clears the first gate, so record v2 as staged with the digest of build2.", "Calculate 8 ÷ 10 = 0.80. That misses the rollout gate, so mark v2 reverted and return v1."], result: "The output is \"v1 reverted\". The registry keeps v2’s digest and reverted stage while v1 continues serving." },
      lab: { trace: "Trace the test gate, the digest record, and the probe gate. The assertions cover a failed test and verify the states of both versions after a reverted rollout.", debug: "If v1 becomes retired during a failed rollout, inspect whether its stage was changed before checking probes.", challenge: "After the assertions, run `pipeline(\"v3\", b\"build3\", True, [1]*9+[0], [1]*9+[0])`. Print the stages for v1 and v3 and explain why an exact 90% passes both gates.", extension: "Run another case with an empty `gold` list. Show that no registry entry was created for that name." },
      takeaway: "Use the supplied test and probe outcomes to explain what stage the registry records for each build.",
      check: "Which gate separates a blocked run from a reverted rollout?",
    },
  ],
  [
    {
      goal: "Estimate how many requests per second a service can handle as workers are added.",
      sections: [
        { heading: "Add workers that do the same work", paragraphs: ["Horizontal scaling means adding worker processes or machines. If each worker handles 30 requests per second, two identical workers can handle 60 requests per second when work is evenly shared and their dependencies keep up."] },
        { heading: "Find the shared limit", paragraphs: ["Workers in this lab share one database that can handle 85 requests per second. The smaller of worker capacity and database capacity sets the service limit. This shared bottleneck explains why adding more workers can stop helping."] },
        { heading: "Allow for time to start workers", paragraphs: ["An autoscaler adds workers as load rises, but new workers take time to become ready. If 40 extra requests arrive per second for 90 seconds, up to 3,600 accumulate when there is no spare capacity. Extra capacity above the arrival rate is needed to drain the queue."] }
      ],
      example: { setup: "Try one, two, and four workers, with 30 requests per second each and a database limit of 85.", steps: ["One worker offers 30, two offer 60, and four offer 120 requests per second. Cap each at 85 to get 30, 60, and 85.", "Compute (85 − 60) ÷ 60 × 100 to get about 41.7%."], result: "Four workers increase throughput by 41.7% over two. The database limits any increase beyond 85 requests per second in this model." },
      lab: { trace: "Follow `min(30*workers,85)`. The assertions check the three capacities and the same cap with eight workers.", debug: "If four workers appear to serve 120 requests per second, check that the database limit is included.", challenge: "After the assertions, print `capacity(3)` and explain whether the third worker already reaches the database limit.", extension: "In a copy, raise the database limit to 150 and update the expected results. Find the smallest worker count that reaches the new limit." },
      takeaway: "Treat worker and shared-resource limits as separate constraints.",
      check: "How many extra requests per second does the third worker add?",
    },
    {
      goal: "Walk through a circuit breaker that pauses calls to a failing dependency and tests whether it has recovered.",
      sections: [
        { heading: "Stop calling during cooldown", paragraphs: ["A dependency is another service the current service calls. A circuit breaker records consecutive failures and opens at a threshold. While open, it returns promptly instead of calling the dependency over and over."] },
        { heading: "Test recovery with a probe", paragraphs: ["Cooldown is the time to wait before making another call. At the deadline the lab tries one operation as a probe. A success clears the failure count. A failure extends the wait. Like Week 25’s Continuous integration example, predictable test inputs make it possible to check the boundary."] },
        { heading: "Choose thresholds using enough traffic", paragraphs: ["Two consecutive failures carry different weight in a busy and quiet service. A rolling fraction divides failures by calls over a recent window. Require a minimum count before acting on the fraction so a single failure does not dominate."] }
      ],
      example: { setup: "Two calls fail at seconds 0 and 1. The cooldown is five seconds.", steps: ["After the second failure, compute `until = 1 + 5` to get second 6. At second 3, return \"open\" before invoking the operation.", "At second 6, `now < until` is false. Call the probe. A success clears the counter and returns \"recovered\"."], result: "The dependency receives no call at second 3. The successful probe makes the service eligible for ordinary calls again." },
      lab: { trace: "Read `Breaker.call` in order. The second-3 assertion uses `lambda: 1/0` so it would raise an error if actually invoked.", debug: "If the probe at 6 is still blocked, compare the current time and deadline using strict less-than.", challenge: "After the assertions, use a new `Breaker` with failures at 0, 1, and 6. Print `until` after the failed probe and try a successful operation at 11.", extension: "Compare a burst of failures with one isolated failure and explain which one reaches the threshold." },
      takeaway: "A breaker trades short-term rejections for fewer calls to an unhealthy service.",
      check: "What deadline follows a failed probe at second 6?",
    },
    {
      goal: "Use a burst simulation to tell saturated throughput apart from rising request latency.",
      sections: [
        { heading: "Put requests into waves", paragraphs: ["Latency measures the wait from arrival to completion. A burst sends many requests at once. Each of the ten slots can finish one request every 20 milliseconds (ms), so requests beyond the first ten wait for later waves."] },
        { heading: "Read p95 and throughput together", paragraphs: ["p95 is a high-end latency measure. Sort the latencies and count up to 95% of the request count, rounded up. Throughput divides completed requests by elapsed seconds. Both measures matter because a busy system can keep its output rate steady while the queue grows."] },
        { heading: "Separate startup from steady traffic", paragraphs: ["Connection setup, model loading, and filling caches can slow the early part of a real run. Measure warmup, steady operation, and recovery separately so the reported numbers have a clear meaning."] }
      ],
      example: { setup: "Ten slots handle a burst of 50 requests in groups of ten.", steps: ["Five waves finish at 20, 40, 60, 80, and 100 ms. The nearest-rank position is the 48th request, rounded up from 47.5, in the last wave.", "Convert 100 ms to 0.1 seconds. Divide 50 by 0.1 to get 500 requests per second."], result: "The p95 is 100 ms even though throughput equals the 500 requests per second from the smaller burst of 20." },
      lab: { trace: "Read `i//slots` as integer division and note that Python list indexes start at zero. The assertion checks both metrics for all three bursts.", debug: "If p95 appears in the wrong wave, check that the code subtracts one from the rank for list indexing.", challenge: "After the assertion, call `burst(21)` and predict both numbers. The 20th completion lands in wave two even though the last completion lands in wave three.", extension: "Call `burst(50, slots=20)` and compare the new latency and throughput with the ten-slot baseline." },
      takeaway: "Use a tail latency measure alongside throughput to see waiting that an output rate can hide.",
      check: "Why do the 20- and 50-request bursts have the same throughput?",
    },
    {
      goal: "Turn a service-level objective into a failure budget and measure how fast a traffic slice spends it.",
      sections: [
        { heading: "Choose the target, unit, and window", paragraphs: ["A service-level objective (SLO) is a measurable reliability target over a stated period. A request-based target of 99.9% success allows 0.1% failures. An error budget is the number of failures that fit inside that allowance."] },
        { heading: "Compare the observed fraction with the allowance", paragraphs: ["The burn rate divides the observed failure fraction by the permitted failure fraction. A burn rate of 3 means the slice spends budget three times as quickly per request as the target allows. Python’s `Fraction` represents ratios exactly here."] },
        { heading: "Should you count requests or minutes?", paragraphs: ["A five-minute outage can affect very different numbers of users at midnight and at peak traffic. A time-based target measures the same outage length in both periods. A request-based target counts the effects per request."] }
      ],
      example: { setup: "The window has 100,000 requests. A slice of 10,000 requests has 30 failures.", steps: ["Subtract 99.9% from 100% to get a 0.1% allowance. Multiply by 100,000 to get 100 failures, then subtract 30 to get 70 left.", "Divide 30 by 10,000 to get 0.3%. Divide 0.3% by 0.1% to get a burn rate of 3."], result: "The slice used 30% of the budget in 10% of the window’s traffic." },
      lab: { trace: "Read the two `Fraction` calculations. The assertions check a budget of 100 and burn rate of 3.", debug: "If the burn rate looks like 0.003, you calculated the observed failure fraction and still need to divide by the allowance.", challenge: "After the assertions, calculate the burn rate with `Fraction(15,10000)/(1-target)` and compute the remaining window budget assuming only these failures.", extension: "Compare the same incidents under a request-based SLO and a target measured in minutes using a stated time window." },
      takeaway: "Always state the target, denominator, and period when reporting budget use.",
      check: "What is the burn rate when the observed failure fraction equals the allowance?",
    },
    {
      goal: "Decide whether a previous response can be reused for a similar request within the same team and policy revision.",
      sections: [
        { heading: "Keep the cache within its allowed context", paragraphs: ["A cache stores a result for later reuse. A semantic cache tries to match requests by meaning. This lab uses a simpler word-overlap proxy. It checks the team and revision first because the same wording can have a different authorized answer in another context."] },
        { heading: "Measure overlap after the context check", paragraphs: ["A set stores unique items. Splitting the request on whitespace supplies the words to put in it. Jaccard similarity divides the number of shared words by the number of distinct words in either request. The result must reach 0.6 unless the text matches exactly."] },
        { heading: "Test for wrong reuse", paragraphs: ["Precision measures correct reuse decisions divided by all reuse decisions. Recall measures correct reuse decisions divided by all valid opportunities to reuse. Record examples where shared words hide a meaning change, since a high hit rate can still include wrong answers."] }
      ],
      example: { setup: "The stored entry is for team A, revision 3, with the request \"reset account password\". Lookup receives \"reset password\".", steps: ["Check A and 3 against the entry’s first two fields. The context passes.", "Count two shared words and three distinct words. Compute 2 ÷ 3, about 0.67, which exceeds 0.6."], result: "The returned response is \"open settings\". Sending the same text with revision 4 returns None, meaning there is no usable cache hit." },
      lab: { trace: "Follow the tuple slice `entry[:2]` and the set operators `&` for intersection and `|` for union. The assertions check a hit and two context misses.", debug: "If another team gets a response, check that the context guard runs before text comparison.", challenge: "After the assertions, call `lookup(\"A\",3,\"password account locked\")`. Work out the overlap and predict the result.", extension: "Develop two sample pairs with similar words but different intent. Inspect whether the threshold would preserve the intended reuse decision." },
      takeaway: "Context agreement and similarity are separate requirements for safe reuse.",
      check: "Why does an exact text match still miss when the policy revision changes?",
    },
    {
      goal: "Trace a service outage and compute how breaker and cache decisions affect the success fraction.",
      sections: [
        { heading: "Check the breaker before the origin", paragraphs: ["The origin is the usual source of the response. The Circuit breaker lesson explains why failures temporarily stop calls to it. Here the second failed call starts a three-second cooldown. `enumerate` supplies each request’s second and key."] },
        { heading: "Use available fallback and count successes", paragraphs: ["The Semantic caching lesson separates a stored reply from a miss. This lab uses exact keys and has a stored reply only for A. As in SLO, divide successful requests by all requests to measure availability for this sample."] }
      ],
      example: { setup: "Requests arrive with keys A, A, B, A, A, A at seconds 0 through 5. The origin recovers at second 4.", steps: ["At seconds 0 and 1, origin calls fail and both A requests use the cache. The second failure sets `until = 1 + 3 = 4`.", "Seconds 2 and 3 skip the origin. B misses and A hits the cache. At seconds 4 and 5 the origin succeeds. Count the four origin calls and five usable responses."], result: "The success fraction is 5 ÷ 6, displayed as 0.833. The B request is the only one without a usable response." },
      lab: { trace: "Follow the cooldown condition, the cache branch, and the final division. The assertions check attempted call times, three cache hits, and five successes.", debug: "If second 4 never calls the origin, check that the deadline comparison is `t >= until`.", challenge: "In a copy, add `\"B\": \"approved snapshot B\"` to `cache` before the loop. Update the expected cache hits to four and successes to six, then compare the provider call times.", extension: "Change the cooldown to four seconds in another copy. Write down the predicted provider times and outcomes before replacing the original expectations." },
      takeaway: "Caching and a breaker can preserve some responses during a dependency outage, and the measured success fraction shows the remaining gap.",
      check: "Why does adding a cached B response change the success fraction without changing the call times?",
    },
  ],

  [
    {
      goal: "Trace how an API gateway identifies a caller, checks a route, and enforces a shared quota.",
      sections: [
        { heading: "Check who and where first", paragraphs: ["An API gateway is the front door for requests. It uses a credential token to identify a tenant, an organization sharing the service. Then it checks the requested path, such as /query or /jobs. The lab uses a fixed token lookup to model this order."] },
        { heading: "Count requests by tenant and time window", paragraphs: ["A quota limits how often a tenant can call. Divide seconds by ten using integer division to identify fixed windows. Both paths draw from the same quota. A permitted call returns HTTP status 200, a missing credential 401, an unknown path 404, and a quota rejection 429."] },
        { heading: "Pass the time limit downstream", paragraphs: ["A caller with a two-second deadline has 1.7 seconds left after 300 ms of gateway work. Passing along the remaining time and a cancellation signal lets the backend stop work the caller no longer needs."] }
      ],
      example: { setup: "Tenant A calls /query at second 1 and /jobs at seconds 2 and 9. It calls /query again at second 10.", steps: ["The first two calls share key (A, 0), incrementing its count from 0 to 2. Reject the call at second 9 because that key has reached the cap.", "At second 10, integer division gives window 1. The new key starts at zero and admits the call."], result: "The statuses are 200, 200, 429, and 200. The last request succeeds because the window changed." },
      lab: { trace: "Follow `route` from token check to count. The assertions cover cross-route sharing, the window boundary, and an unfamiliar token.", debug: "If /query and /jobs have separate quotas, inspect whether path was included in `key`.", challenge: "After the assertions, call `route(\"demo\",\"/missing\",11)` and inspect `counts[(\"A\",1)]` before and after.", extension: "Use a fresh `counts` and try valid calls at seconds 8, 9, 10, and 11. Explain how four calls can fit around a window boundary." },
      takeaway: "Authorization, route checks, and rate limits answer different questions at the gateway.",
      check: "Why does a failed path lookup leave the tenant’s quota untouched?",
    },
    {
      goal: "Compare distributing by turn with distributing by the number of requests still running.",
      sections: [
        { heading: "Distribute the work", paragraphs: ["A load balancer assigns requests to backend servers. This shares work across workers as in Week 26’s Horizontal scaling lesson. Round-robin rotates through servers in order without considering how long their earlier jobs take."] },
        { heading: "Count jobs that are still running", paragraphs: ["Least-connections here picks the server with the fewest active jobs. First remove jobs that end at or before the arrival time. Resolve a tie by choosing the lower server index, as Python’s `min` does in this simulation."] },
        { heading: "Keep track of state held on one worker", paragraphs: ["Session affinity routes a particular client back to the same worker. It can make a local cache useful between calls. A busy client can make load uneven, and moving it to another worker loses state held only on the first."] }
      ],
      example: { setup: "A ten-second job arrives at second 0, then three one-second jobs arrive at seconds 1, 2, and 3.", steps: ["Both policies start on server 0 and send the second arrival to server 1. At second 2, server 1 has finished and server 0 is still busy.", "Round-robin sends that third job to server 0 and the fourth to server 1. Least-connections assigns both remaining jobs to server 1 after removing completed jobs."], result: "The paths are [0, 1, 0, 1] and [0, 1, 1, 1]. The second policy takes active work into account." },
      lab: { trace: "Read the end-time filter and then follow each policy. The assertions check assignments for both policies.", debug: "If a one-second job still counts as active one second later, inspect the strict comparison `end > t`.", challenge: "In a copy, change the durations to `[10,2,1,1]`. Track the active counts at second 2 and update the expected paths before running.", extension: "Add a third server and compare both policies on the same arrivals." },
      takeaway: "A balanced number of assignments can still leave uneven active work.",
      check: "What happens when the policy needs to break a tie between busy servers?",
    },
    {
      goal: "Read a replicated job status without going back to a version older than the client can accept.",
      sections: [
        { heading: "Understand primary and follower copies", paragraphs: ["A replica is a copy of stored data. The primary holds the newest update in this example. A follower applies changes later and can still say queued while the primary says done. A revision number identifies the order of changes."] },
        { heading: "Ask for a minimum revision", paragraphs: ["The client asks for a copy at or above a revision it requires. Try the follower first and then the primary. If neither qualifies, return None. A follower should apply only newer updates so a late message cannot undo progress."] },
        { heading: "Think about overlapping replica sets", paragraphs: ["A quorum is a minimum number of replicas that participate. With three replicas, a read set of two and a write set of two must share one replica. Under a suitable protocol, the read can use revision numbers to identify the newest acknowledged value it received."] }
      ],
      example: { setup: "The primary is (2, \"done\") and the follower is (1, \"queued\"). A client requires revision 2.", steps: ["Check the follower’s revision. Because 1 is below 2, continue to the primary and take (2, \"done\").", "Apply revision 2 to the follower, then compare a late revision 1 against the new 2. Skip the older message."], result: "The follower ends at (2, \"done\"). The client sees an acceptable result before the follower catches up." },
      lab: { trace: "Trace `read` and the update loop. The assertions test a stale but acceptable read, a read requiring the primary, a missing revision, and forward-only updates.", debug: "If the follower returns to queued, look for a missing version comparison or a reversed inequality.", challenge: "After the assertions, call `read(2)` and explain why the follower now satisfies it.", extension: "In a copy, add a revision 3 status to the update loop. Write down the follower’s expected final revision and adjust the final assertion." },
      takeaway: "Version checks let replicas tolerate delay and old messages while honoring a client’s minimum revision.",
      check: "Before synchronization, what would a client requiring revision 3 get?",
    },
    {
      goal: "Estimate the fraction of requests that remain usable when a dependency fails.",
      sections: [
        { heading: "Identify what must work", paragraphs: ["Availability measures how often a service can deliver an acceptable outcome. In this example, the database is required to establish access and the provider is required for a fresh answer. Assuming independent success probabilities, multiply them to estimate the chance that both work."] },
        { heading: "Count fallback only where allowed", paragraphs: ["Use the cache only if the database works and the provider fails. Week 26’s Semantic caching lesson explains why reuse must satisfy the request’s context. Add the chance of acceptable fallback to the provider success probability before multiplying by database availability."] },
        { heading: "Repair time matters too", paragraphs: ["If a component runs an average of 990 hours before a failure and takes 10 hours to repair, expected uptime is 990 ÷ 1,000 = 99%. Cutting repair time to five hours raises that fraction to about 99.5%."] }
      ],
      example: { setup: "The database and provider each succeed 99% of the time. An acceptable cache covers half of provider failures.", steps: ["Without fallback, calculate 0.99 × 0.99 = 0.9801.", "With fallback, add 0.01 × 0.5 to the provider success fraction, then multiply 0.995 by 0.99 to get 0.98505."], result: "The estimated usable fraction rises from 98.01% to 98.505%. Database failures still make responses unavailable." },
      lab: { trace: "Read the ordered branches in `serve` and compare `base` with `degraded`. The assertions cover the authorization dependency and acceptable fallback.", debug: "If an unavailable database is followed by a cache serving a response, check that the database branch runs first.", challenge: "After the assertions, estimate availability if only one quarter of provider failures have acceptable cache coverage. Then call `serve(True,False,False)` to check one uncovered case.", extension: "Sketch an outage that brings both dependencies down together and explain why the independence assumption needs to be rechecked." },
      takeaway: "Estimate availability from complete request paths and count fallback only when it is usable.",
      check: "What limits availability even with a cache that covers every provider failure?",
    },
    {
      goal: "Update a job view safely when event messages can arrive more than once or out of order.",
      sections: [
        { heading: "Separate events from the view they build", paragraphs: ["An event records a change, such as a job finishing. A consumer reads it and updates a projection, a view built for reading that information. An event ID distinguishes messages and a version identifies the order of updates for a job."] },
        { heading: "Handle duplicates and older updates separately", paragraphs: ["Check whether the event ID is already in `seen`. Then apply a new event’s snapshot only if its version exceeds the stored version, as in this week’s Consistency lesson. Record the ID even if the newly seen event was too old to change the view."] },
        { heading: "Keep messages understandable as code changes", paragraphs: ["An event schema describes the fields and their meanings. An optional new field with a default lets old messages keep working. A changed meaning in an existing field can break consumers even when the message still parses."] }
      ],
      example: { setup: "For job j, apply e2 with version 2 done, then e1 with version 1 created, then e2 again.", steps: ["The first e2 moves j from the default version 0 to version 2 and enters `seen`. The next event is new to `seen`, but its version 1 loses the comparison.", "The last e2 is already recorded, so return early. Count two event IDs and one job still at version 2."], result: "The output shows j as (2, \"done\") and two distinct IDs. The view stays current through replay and reordered arrivals." },
      lab: { trace: "Follow the ID check and the version check. The assertion verifies the final view and the number of unique event IDs.", debug: "If the projection ends as created, check the stored version before writing it.", challenge: "After the assertion, call `apply(\"e3\",\"j\",3,\"archived\")` twice. Print `jobs` and `len(seen)`.", extension: "In a fresh copy, swap the first two events and verify that the projection still ends at version 2." },
      takeaway: "Use IDs to handle repeated messages and versions to decide which snapshot is current.",
      check: "How does the program handle a new ID that carries an old version?",
    },
    {
      goal: "Size a worker pool for two tenants and show that their job status records stay separate.",
      sections: [
        { heading: "Admit traffic before distributing it", paragraphs: ["The API gateway quota caps each tenant at 40 jobs per second. After admitting those jobs, distribute them round-robin as in Load balancer. Each worker can process 20 jobs per second, with a 70% target so it has spare capacity."] },
        { heading: "Keep a status view keyed by tenant and job", paragraphs: ["The Event-driven architecture lesson explains why status is a separate view. This lab represents it with tuple keys. Keeping A’s job 0 separate from B’s job 0 preserves tenant-specific state. A provisioned spare supports Availability when a worker is lost."] }
      ],
      example: { setup: "A submits 50 jobs per second and B submits 30.", steps: ["Admit 40 from A and 30 from B. A worker’s target load is 20 × 0.7 = 14 jobs per second. Divide 70 by 14 to obtain five active workers.", "Assign 14 jobs to each worker and provision a sixth worker as a spare. Change (A, 0) to done and leave (B, 0) queued."], result: "The output describes six provisioned workers, 70 admitted jobs, and five workers each assigned 14. The state change affects A’s job only." },
      lab: { trace: "Follow the quota, round-robin assignment, and tenant tuple in the projection. The assertions check per-worker load and B’s unchanged status.", debug: "If both job 0 records change together, inspect whether the tenant is part of the dictionary key.", challenge: "In a copy, set B’s traffic to 15. Calculate the needed worker count for 55 jobs and revise `required == 5` in the combined assertion. Compare the busiest worker with the 14-job target.", extension: "In a fresh copy with the original 70 jobs, change the active worker list to `list(range(1, 5))`. Predict the peak assignment, then replace the combined assertion with `assert max(assignment.values()) == 18 and required == 5`. Compare the peak of 18 with the target of 14." },
      takeaway: "Admission control, worker sizing, and tenant-aware state protect different parts of the same design.",
      check: "Why does the printed fleet size exceed the number of workers in the assignment dictionary?",
    },
  ],
  [
    {
      goal: "Route an image task to an eligible model by comparing cost per expected success.",
      sections: [
        { heading: "Filter for capability and budget", paragraphs: ["A model router chooses which model handles a request. For an image task, first require vision support and a price within the per-call budget. For an eligible model, the estimated success probability must be above zero."] },
        { heading: "Compare the eligible offers", paragraphs: ["Divide price by success probability to estimate cost per successful outcome across many similar calls. A lower per-call price can be more expensive per success when the model succeeds less often. Estimate success on examples similar to the workload, using comparable benchmarks as in Week 25’s Model registry lesson."] },
        { heading: "Test routing signals", paragraphs: ["A router might use prompt length as a shortcut for difficulty. Test short difficult inputs and long easy ones to see where that shortcut breaks. Record the chosen model and success of its response separately."] }
      ],
      example: { setup: "An image request has a six-cent budget. The text, mini, and full offers cost 1, 4, and 6 cents.", steps: ["Discard text because it has no vision support. Mini and full both meet the budget.", "Calculate 4 ÷ 0.5 = 8 cents per expected success for mini and 6 ÷ 0.9 ≈ 6.67 for full."], result: "The router chooses full. The estimated cost per success is lower even though the price of each call is higher." },
      lab: { trace: "Read the tuple fields and comprehension filters in `route`. The assertions cover the winner at six cents and no eligible offer at three.", debug: "If text wins, check that the vision flag filters offers before calculating the minimum.", challenge: "After the assertions, append `(\"trial\",True,5,.8)` to `offers`. Try `route(5)` and `route(6)`, and compare its 6.25-cent estimate with the other models.", extension: "Add a vision model with zero success probability and explain why it has no score." },
      takeaway: "Filter out unsuitable offers before comparing an estimate of useful work per unit cost.",
      check: "Why does the cheapest offer overall never win an image task here?",
    },
    {
      goal: "Calculate the throughput and waiting time that change when a model processes requests in a batch.",
      sections: [
        { heading: "Share a fixed dispatch cost", paragraphs: ["Inference means running a trained model, as introduced in Week 5. Batching runs several items together. The runtime here takes eight milliseconds to dispatch the batch and two more milliseconds per item."] },
        { heading: "Add time spent waiting for the batch", paragraphs: ["Throughput counts items completed per second of busy runtime. Completion latency also includes time waiting for enough items to arrive. With arrivals spaced three milliseconds apart, the fourth item waits zero and the first waits nine before a four-item batch launches."] },
        { heading: "Account for different input lengths", paragraphs: ["Padding extends short inputs to match the longest one in some runtimes. Lengths 10, 10, 10, and 90 use 360 token slots after padding but hold only 120 real tokens. Group by similar length when wasted compute matters."] }
      ],
      example: { setup: "Compare a batch of one with a batch of four, assuming arrivals every three milliseconds.", steps: ["For one, calculate 8 + 2 = 10 ms and 1,000 ÷ 10 = 100 items per second of busy time.", "For four, calculate 8 + 2 × 4 = 16 ms and 4,000 ÷ 16 = 250 items per second. Average the waits 0, 3, 6, and 9 to get 4.5 ms, then add 16 to get 20.5 ms."], result: "Batching raises the busy-time throughput from 100 to 250 items per second while modeled average completion latency rises from 10 to 20.5 ms." },
      lab: { trace: "Follow `work` and `waits`. The assertions check one and four items, and the final loop also prints eight.", debug: "If your throughput is correct but latency is too small, check that the mean wait is included.", challenge: "After the assertions, call `batch(2)`. Explain why a 12 ms runtime still gives 13.5 ms average completion latency.", extension: "In a copy, set arrivals five milliseconds apart and revise only the expected latency for the batch of four. Explain which metric stays fixed." },
      takeaway: "Batching shares runtime overhead while adding wait for the requests collected together.",
      check: "Why can throughput rise while individual requests take longer?",
    },
    {
      goal: "Calculate request, token, and validated-task throughput from the same completion log.",
      sections: [
        { heading: "Set a clear measurement window", paragraphs: ["Throughput measures how much work finishes per unit time. This lab counts completions from second 0 up to but excluding second 10. The right boundary belongs to the next window, letting consecutive windows count each record once."] },
        { heading: "Choose what counts as useful", paragraphs: ["As in Week 26’s Load testing lesson, divide by elapsed seconds and state the unit. Request throughput counts all completions. Token throughput counts generated pieces of text. Useful throughput counts completions that pass validation, a check of whether the result meets its expected contract."] },
        { heading: "Compare the unit with the goal", paragraphs: ["Thirty replies of 20 tokens each yield 600 tokens/s. Ten replies of 100 yield 1,000 tokens/s. The first service wins in requests per second and the second in tokens per second. Use validated-task rates when measuring correct deliveries."] }
      ],
      example: { setup: "The first four events finish at seconds 1, 3, 6, and 9. They generate 100, 150, 50, and 100 tokens. The second fails validation.", steps: ["Count four completed requests and add the tokens to get 400. Count three validated completions. Exclude the completion at exactly 10.", "Divide each total by ten seconds to get 0.4 requests/s, 40 tokens/s, and 0.3 validated tasks/s."], result: "The 0.1 tasks/s gap between gross and useful rates comes from one failed validation in the window." },
      lab: { trace: "Follow `window` and the three values in `rates`. The assertions check the rates and count all five events across the boundary.", debug: "If the result includes five completions, check that second 10 is excluded with a strict comparison.", challenge: "After the assertions, calculate the same three rates for `10 <= e[0] < 20`, still dividing by ten seconds.", extension: "Add per-tenant labels in a copy and report both total and useful rates for each group." },
      takeaway: "State the unit and window together so the rate answers a specific question.",
      check: "Why can a failed validation still contribute to token throughput?",
    },
    {
      goal: "Trace how two clinics sharing a service keep their cached answers separate.",
      sections: [
        { heading: "Identify the tenant and the caller’s role", paragraphs: ["Multi-tenancy means serving multiple organizations with shared software. Each clinic is a tenant in this synthetic example. The `role` argument represents a permission already checked by sign-in. The lab admits only callers with the staff role."] },
        { heading: "Build a key from the whole reuse context", paragraphs: ["Follow Week 26’s Semantic caching lesson and attach the clinic, role, and policy revision to the question. The four-part tuple distinguishes two identical questions. Changing the revision directs lookups to a new key while the old entry stays in the dictionary."] },
        { heading: "Check every data path", paragraphs: ["Logical isolation enforces boundaries in shared systems. Physical separation uses dedicated stores or processes. Under either design, test background work, backups, exports, and logs as well as the request path."] }
      ],
      example: { setup: "Clinics A and B both use staff role and revision 1 to ask \"hours\".", steps: ["Store \"A hours\" under (A, staff, 1, hours) and \"B hours\" under (B, staff, 1, hours). That yields two keys.", "Look up A at revision 2 and get \"miss\". Look up B at revision 1 and get \"B hours\". A guest is denied before any lookup."], result: "B can still use its first answer after A changes policy, and the guest role receives no cached answer." },
      lab: { trace: "Follow the role guard and composite key in `ask`. The assertions check denial, A’s revision miss, and B’s hit.", debug: "If A overwrites B, inspect whether the key includes `site` as well as the query.", challenge: "After the assertions, call `ask(\"A\",\"staff\",2,\"hours\",\"A revised hours\")`. Print both revision-2 results and the number of entries.", extension: "Write a small list of export and restore checks that would reveal accidentally mixing these two clinics." },
      takeaway: "Build tenant and permission context into every cache write and read.",
      check: "What does changing a revision do to the old dictionary entry?",
    },
    {
      goal: "Turn expected traffic and cache hits into a worker count with a spare.",
      sections: [
        { heading: "Estimate work that reaches the model", paragraphs: ["Capacity planning estimates resources needed for future load. This lab scales request rate by the fraction that misses the cache and the expected generated tokens per miss. The result is tokens per second, the same workload unit discussed in Throughput."] },
        { heading: "Leave headroom and handle a failure", paragraphs: ["A worker can generate 500 tokens/s at full load. Aim for 80% utilization, the share of its full rate you plan to use. That gives 400 usable tokens/s per worker. Round up the demand divided by that rate, then add one spare."] },
        { heading: "Consider bursts and draining", paragraphs: ["If arrivals rise from below capacity to 110 jobs/s for 40 seconds while the pool serves 80, the queue grows by 1,200 jobs. Once arrivals settle at 60, 20 jobs/s of spare capacity drains the queue in 60 seconds."] }
      ],
      example: { setup: "The workload has 20 requests per second. A cache serves 25%, and each miss generates 80 tokens.", steps: ["Compute 20 × 0.75 = 15 misses/s and 15 × 80 = 1,200 tokens/s. Divide by 400 and get three working units.", "Add one spare to get four workers. With no cache, compute 20 × 80 = 1,600 tokens/s, or four active plus one spare."], result: "The example needs four workers with cache hits and five when every request reaches the model." },
      lab: { trace: "Read `fleet` from the hit-rate check through rounding and the spare. The assertions compare warm and cold cache.", debug: "If the fleet seems too small, check that worker capacity uses 0.8 × 500 and that the spare is added after rounding.", challenge: "After the assertions, print `fleet(30,.5)` and show the miss rate and total tokens per second.", extension: "Estimate two fleet sizes using different token counts for short and long requests. Compare that plan with sizing from one average." },
      takeaway: "Match the demand and capacity units, then allow for headroom and a lost worker.",
      check: "How does a lower cache hit rate change the required number of workers?",
    },
    {
      goal: "Size separate text and vision pools and explain why a cold text cache adds two workers.",
      sections: [
        { heading: "Identify which model pool receives each request", paragraphs: ["A pool is a group of workers that serve one workload. The Model router lesson distinguishes capabilities such as text and vision. Here the split is already given. Take the arrival rate and remove requests that hit the cache, while assuming vision receives no hits."] },
        { heading: "Use a sustainable per-worker rate", paragraphs: ["From Capacity planning, use only 80% of the workers’ full throughput and round up to a whole worker. This example sizes active workers. Its given per-worker rates would need measuring at the chosen batch size, as discussed in Inference batching and Throughput."] }
      ],
      example: { setup: "Text receives 100 requests/s with a 40% hit rate and 25 requests/s full capacity per worker. Vision receives 12 requests/s and each of its workers can handle 10 requests/s.", steps: ["Text demand is 100 × 0.6 = 60 misses/s. Divide by 25 × 0.8 = 20 requests/s to get three text workers. Vision needs 12 ÷ 8 = 1.5, rounded up to two.", "Set the text hit rate to zero. Demand rises to 100 misses/s, so 100 ÷ 20 = five workers. Vision still needs two."], result: "A cold cache requires two additional text workers. Vision has the same load in both plans." },
      lab: { trace: "Trace each pool tuple and the division by usable capacity. The assertions verify the two active-pool counts for a warm cache and the cold text count.", debug: "If vision has only one worker, check that `ceil` rounds the fractional result up.", challenge: "After the assertions, print `plan(.2)` and explain how 80 misses per second change the text fleet.", extension: "Using the returned numbers, add one spare to each pool and explain the difference between active and provisioned counts." },
      takeaway: "Size each workload from its own demand and measured usable capacity.",
      check: "Which input changes across the two printed plans, and why does it change only one pool?",
    },
  ],

  [
    {
      goal: "Publish a configuration change and prevent a later proposal based on an older revision from undoing it.",
      sections: [
        { heading: "Separate decisions from request execution", paragraphs: ["The control plane manages configuration, policy, and deployment choices. An operator proposes a token limit, measured here in pieces of text. Validate the caller’s role and a limit between 1 and 4,096 inclusive before checking the version."] },
        { heading: "Check the proposal’s starting revision", paragraphs: ["A revision records which configuration the caller read. Compare it with the latest revision before saving. This check prevents overlapping changes from overwriting each other silently, as version checks protected job status in Week 27’s Consistency lesson."] },
        { heading: "Confirm workers understand new policy", paragraphs: ["A policy using a new `allowed_regions` field has little effect on an old worker that ignores it. Record the minimum compatible worker version and verify that it is running before activating rules that require it."] }
      ],
      example: { setup: "The limit is 256 at revision 1. Two operators separately propose 512 and 128 based on revision 1.", steps: ["Accept 512 first and append it. The history now has two entries, so revision 2 is current.", "The proposal for 128 still names revision 1, so return \"conflict\". A reader proposing it against revision 2 fails the role check."], result: "The history keeps (1, 256) and (2, 512). Neither a stale writer nor a reader can replace the accepted limit." },
      lab: { trace: "Follow role and range validation, the base comparison, and the append. The assertions cover acceptance, conflict, and denial.", debug: "If a reader gets \"conflict\", inspect whether the role guard ran before the revision check.", challenge: "After the assertions, try `publish(\"operator\",2,4097)`, then `publish(\"operator\",2,4096)`. Verify the latest revision and explain which limit qualifies.", extension: "Add a proposal that names a minimum worker version and use a sample list of worker versions to decide whether this policy can activate." },
      takeaway: "A policy write needs an authorized operator, valid values, and the version the operator actually reviewed.",
      check: "How can the second operator retry the proposal after a conflict?",
    },
    {
      goal: "Follow a request through admission and account for tokens when the model uses less than it reserved.",
      sections: [
        { heading: "Apply policy in the request path", paragraphs: ["The data plane handles live requests under the rules the control plane publishes. Here admission checks the tenant’s token budget before serving the task. The prompt has a known token cost and the completion ceiling caps how many new tokens can be generated."] },
        { heading: "Reserve the maximum and return what went unused", paragraphs: ["Reserve prompt plus ceiling first. An unaffordable reservation returns \"busy\". Otherwise charge for the request and return the difference between the ceiling and tokens actually generated. Keep balances per tenant as in Week 28’s Multi-tenancy lesson."] },
        { heading: "Share one overall deadline", paragraphs: ["A two-second request that spends 350 ms on admission, 450 ms on queueing, and 200 ms on delivery has 1,000 ms left for inference. Track elapsed time across stages, as in Week 27’s API gateway discussion."] }
      ],
      example: { setup: "A has 100 tokens. The request needs 30 prompt tokens, reserves up to 50 response tokens, and generates 12.", steps: ["Reserve 30 + 50 = 80 and leave 20. Return 50 − 12 = 38 unused tokens. The resulting balance is 58.", "A second identical request requires 80 again, exceeding 58. Deny admission and keep B’s balance at 100."], result: "The first request costs A 42 tokens. The second is busy even though it might also use only 42, because the service must reserve for up to 80." },
      lab: { trace: "Trace `reserve` and the two balance updates. The assertions check both requests and tenant isolation.", debug: "If A is left with 20, check whether the unused part of the completion reservation was returned.", challenge: "After the assertions, call `route(\"A\",8,50,20)`. Explain why the exact 58-token reservation passes and calculate the final balance.", extension: "Create a table of admission, queueing, inference, and delivery times for one example and compute how much deadline each stage leaves." },
      takeaway: "Reserve within each tenant’s budget and settle against the measured use.",
      check: "Why does A’s second request need more tokens to enter than the first request ultimately used?",
    },
    {
      goal: "Retry a workflow after the worker loses its reply while keeping a single external receipt.",
      sections: [
        { heading: "Separate a reply from a committed effect", paragraphs: ["Durable execution means work can resume from records that survive a worker failure. The remote service may complete the job before the worker receives its response. Use the same idempotency key, a stable identifier that lets the remote service recognize a repeated operation."] },
        { heading: "Checkpoint the result once received", paragraphs: ["A checkpoint stores enough progress to resume. The lab uses two dictionaries to represent persistent stores, one for remote receipts and one for worker checkpoints. A retry contacts the service if the checkpoint is missing, but the receipt key prevents a second effect."] },
        { heading: "Record outgoing work before sending", paragraphs: ["An outbox stores a message in the same local transaction as the application change. The transaction either saves both together or neither. A later publisher retries delivery using a stable key, similar to duplicate handling in Week 27’s Event-driven architecture."] }
      ],
      example: { setup: "The first run for job17 creates receipt 1 and then loses its reply before recording a checkpoint.", steps: ["Retry with the same key. Count another attempt, find receipt 1 already stored, and copy it into `checkpoints`.", "Run job17 a third time. Find the checkpoint and return 1 immediately, leaving the attempts list at two entries."], result: "There are two network attempts and one receipt. Once checkpointed, the job can return its result locally." },
      lab: { trace: "Trace the append to `attempts`, the remote receipt lookup, the simulated crash, and the checkpoint. The assertions check both counts and the returned receipt.", debug: "If a retry creates receipt 2 for job17, examine whether it used the same key and whether receipts survived the simulated crash.", challenge: "After the assertions, try `run(\"job18\")` twice without a crash. Compare attempts and receipts before and after.", extension: "Sketch your own timeline with a crash just before sending and another just after a remote effect. Mark which store must contain the key at each stage." },
      takeaway: "Retries recover lost replies when keys and progress records survive the worker.",
      check: "Why does the third job17 run avoid adding to the attempts list?",
    },
    {
      goal: "Measure downtime and possible data loss separately in a backup restore drill.",
      sections: [
        { heading: "Find the newest usable backup", paragraphs: ["A backup snapshot captures data at a point in time. The recovery point objective (RPO) limits how far back you can lose updates. Subtract the snapshot time from the failure time to estimate that loss window."] },
        { heading: "Measure until the service is back", paragraphs: ["The recovery time objective (RTO) limits time from failure to usable service. Subtract failure time from recovery completion, including checks that restored data can be used. The lab restores a SQLite backup into a fresh in-memory database to verify which rows survive."] },
        { heading: "Budget the whole drill", paragraphs: ["If detection, approval, restore, and validation take 3, 4, 6, and 5 minutes in sequence, total recovery takes 18 minutes. A faster restore saving two minutes still misses a 15-minute objective. Look for independent preparation that can start sooner."] }
      ],
      example: { setup: "A failure happens at minute 75. The newest snapshot is from minute 60 and restoration is complete at minute 83.", steps: ["Compute 75 − 60 = 15 minutes of possible lost updates. This exceeds the 10-minute loss target.", "Compute 83 − 75 = 8 minutes of downtime. This meets the 12-minute downtime target. Confirm that only job 1 is in the backup."], result: "The drill meets its RTO and misses its RPO. Job 2 illustrates a write made after the snapshot that restoration cannot recover." },
      lab: { trace: "Trace the backup before job 2 and then the restore. The assertions check one restored row and both recovery thresholds.", debug: "If job 2 unexpectedly appears, check when `source.backup(backup)` ran relative to the insert.", challenge: "After the assertions, calculate loss and outage for a hypothetical snapshot at minute 70 and restoration at minute 89. Compare both objectives.", extension: "In a copy, take the backup after inserting job 2 and update the restored-row assertion. Explain which timeline assumption would need updating to claim a shorter loss window." },
      takeaway: "A backup restore can finish quickly and still lose more updates than the acceptable window.",
      check: "What changes in this drill if the latest usable backup is from minute 70 and service still returns at 83?",
    },
    {
      goal: "Compare managed and local service costs at the break-even point and when an extra machine is needed.",
      sections: [
        { heading: "Separate per-request and fixed costs", paragraphs: ["A trade-off is a choice between designs with different benefits and costs. The managed option costs three cents per request. Local processing costs one cent per request plus a fixed $400 for each machine. Use integer cents so ties are exact."] },
        { heading: "Count full machines", paragraphs: ["Each local machine supports up to 25,000 requests in the modeled period. Use ceiling division to count machines as in Week 28’s Capacity planning lesson. An extra request beyond that limit can require a full second machine."] },
        { heading: "Compare more than price", paragraphs: ["One design dominates another if it is at least as good on every relevant measure and better on one. With equal privacy and quality, an 8-cent response at 300 ms dominates a 9-cent response at 350 ms. A 6-cent response at 500 ms leaves a cost and latency choice."] }
      ],
      example: { setup: "Compare 20,000 requests, then 25,000 and 25,001 requests, with each machine limited to 25,000.", steps: ["At 20,000 requests, managed costs 3 × 20,000 = 60,000 cents. Local costs 40,000 + 20,000 = 60,000 cents.", "At 25,000 requests, local costs 65,000 cents versus 75,000 managed. The next request requires another machine, so local jumps to 105,001 versus 75,003 managed."], result: "The designs tie at 20,000 and the cheaper design changes across the machine boundary." },
      lab: { trace: "Trace ceiling division in `costs`. The assertions cover the tie and the first request beyond one machine.", debug: "If local stays cheaper at 25,001, check whether you rounded partial machine demand up.", challenge: "After the assertions, print `costs(40000)` and compare both costs at the second break-even point.", extension: "Add latency and privacy columns to the design comparison and record whether either option meets all your stated constraints." },
      takeaway: "Capacity steps change the cost curve, so compare options at the expected operating volume.",
      check: "Why can one additional request change the cheaper design?",
    },
    {
      goal: "Review three candidate architectures against approval, data loss, and recovery requirements.",
      sections: [
        { heading: "Write the constraints before judging designs", paragraphs: ["The toy review requires explicit approval, at most five minutes of lost updates, and at most fifteen minutes of downtime. Approval reflects the Control plane lesson. The two time limits come from Disaster recovery and apply independently."] },
        { heading: "Walk through the failure timeline", paragraphs: ["A synchronous design, a queue-based design, and a standby are represented by their drill results. A standby is a backup system ready to take over. Use the Durable execution lesson to ask what survives failure, then make the Trade-off decision using all the constraints."] }
      ],
      example: { setup: "Sync is approved with 8 minutes loss and 10 downtime. Queue is approved with 2 and 12. Standby has no approval and records 0 and 3.", steps: ["Reject sync because 8 exceeds the loss limit. Queue meets both time limits and is approved.", "Reject standby because it lacks approval despite meeting the time limits. Keep queue as the only entry in `passed`."], result: "The result is ['queue']. A fast recovery time alone cannot outweigh a failed requirement." },
      lab: { trace: "Follow the three Boolean conditions and how `*args` passes the remaining tuple fields. The assertions check the selected design and the exact boundaries.", debug: "If standby appears, inspect whether the approval is required in addition to both time checks.", challenge: "After the assertions, call `review(True,5,15)` and `review(True,5,16)`. Explain why only the first passes.", extension: "Give each design a short written review covering requirements, a simulated failure timeline, and a verdict." },
      takeaway: "State the gate each rejected design failed and link the accepted design to evidence for every gate.",
      check: "Which change to the standby record would allow it to pass?",
    },
  ],
  [
    {
      goal: "Read two linked synthetic healthcare records and verify that the observation points to a patient in the export.",
      sections: [
        { heading: "Identify the resource type and key", paragraphs: ["FHIR stands for Fast Healthcare Interoperability Resources. It defines ways of exchanging healthcare data. A resource is a structured record of a particular type. In this fixture, a Patient stores information identifying a person receiving care and an Observation represents a measurement."] },
        { heading: "Follow the subject reference", paragraphs: ["Combine `resourceType` and `id` to get a key such as Patient/p1. The Observation’s subject identifies whom it concerns. The lab checks whether it has a status and the subject reference resolves to a Patient. A full FHIR check also tests fields such as the measurement code and rules for the chosen FHIR version."] },
        { heading: "Choose what the link means over time", paragraphs: ["A link to the current Patient can show later corrections when opened again. For a historical reconstruction, preserve the referenced record version or document the date of the snapshot."] }
      ],
      example: { setup: "The export has Patient/p1 and Observation/o1 with status final and subject Patient/p1.", steps: ["Build the index from the two type-and-ID keys. Look up the subject and find a Patient, so one of one links resolves.", "Change the subject reference in a copy to Patient/p2. The row still contains the same fields, but zero of one links now resolve."], result: "The program prints the p1 Patient record. Structural fields and a working link are two checks with different results." },
      lab: { trace: "Trace how `index` is built and how `linked` looks up the subject. The assertions check the valid link and a missing patient.", debug: "If Patient/p1 does not resolve, compare case and slashes in the index key and reference.", challenge: "After the assertions, evaluate `linked(dict(o, status=\"\"))` and `linked(dict(o, subject={\"reference\":\"Observation/o1\"}))`. Explain each failure.", extension: "Create a second synthetic Patient entry and check the linked result before and after adding it to the index." },
      takeaway: "FHIR resource links need a matching identity of the expected type.",
      check: "Could a JSON record parse successfully and still refer to an absent patient?",
    },
    {
      goal: "Resolve a synthetic local patient number by keeping its issuing system with its value.",
      sections: [
        { heading: "Keep identity in context", paragraphs: ["A FHIR Patient can include identifiers assigned by different organizations. An identifier system names the namespace, the organization or scheme that gives a number meaning. Two clinics can issue the same string to different people."] },
        { heading: "Look up a verified crosswalk", paragraphs: ["A crosswalk is a table translating known local identifiers to another set of identifiers. In the lab, a pair such as (urn:demo:a, \"007\") resolves to an internal ID. Treat the number as text so leading zeroes survive. Send unknown pairs for review."] },
        { heading: "Preserve evidence for corrections", paragraphs: ["A merge combines records believed to describe one person. A split reverses a mistaken merge. Keep source identifiers and the reason and time a link was accepted so a later correction can separate the histories."] }
      ],
      example: { setup: "Site A and site B both use \"007\". B also has a verified alternate number \"018\".", steps: ["Combine each 007 with its site namespace. The A pair maps to p1 and the B pair to p2.", "Look up B’s 018 separately and find p1. Search B’s 999 and get \"review\" because the mapping is absent."], result: "B returns [p2, p1, review] for those three numbers. Matching digits alone would have collapsed two people into one key." },
      lab: { trace: "Read the tuple keys in `crosswalk` and the fallback in `lookup`. The assertions cover cross-site collision, an alternate identifier, and a missing leading zero.", debug: "If the two 007 values collapse, inspect whether a join discarded the identifier system.", challenge: "After the assertions, compare `lookup(\"b\",\"018\")` with `lookup(\"b\",\"18\")` and explain the difference.", extension: "Add a verified synthetic identifier from clinic c with the same digits and check that it resolves independently." },
      takeaway: "Use both the issuing system and the literal identifier when linking patient records.",
      check: "Which evidence lets B’s 018 resolve to p1 even though B’s 007 resolves to p2?",
    },
    {
      goal: "Normalize synthetic temperature measurements to one unit before comparing them.",
      sections: [
        { heading: "Read what was measured", paragraphs: ["A FHIR Observation represents a measurement or finding. Its quantity can carry a numeric `value` and a unit `code`. The fixture uses `Cel` for degrees Celsius, `[degF]` for degrees Fahrenheit, and `/min` for a frequency, meaning occurrences per minute."] },
        { heading: "Convert compatible units first", paragraphs: ["If the quantity already uses Celsius, keep it. For Fahrenheit, subtract 32 and multiply by 5/9. A missing value remains None. A frequency describes a different kind of measurement and raises an error here."] },
        { heading: "Decide which version to include", paragraphs: ["A corrected observation may describe the same event with a replacement value. If 10 corrects an earlier 12, averaging them produces 11, a value neither version reported. Keep the record history and choose one version for the analysis using a documented rule."] }
      ],
      example: { setup: "Compare 98.6 degrees Fahrenheit and 37 degrees Celsius in the fixture.", steps: ["A raw mean would be (98.6 + 37) ÷ 2 = 67.8 with mixed units. Convert the first value by calculating (98.6 − 32) × 5/9 = 37.", "Leave the second at 37 °C and average the normalized pair. A quantity of 75 per minute is rejected because it has no temperature conversion."], result: "The meaningful mean for the two synthetic readings is 37 °C. This exercise checks units and arithmetic." },
      lab: { trace: "Trace how `celsius` reads `value` and `code`. The assertions and exception handler cover conversion, missing data, and a rejected frequency.", debug: "If comparison with 37 fails due to a tiny decimal difference, use `isclose` as shown in the lab.", challenge: "After the original checks, call `celsius(dict(value=32,code='[degF]'))` and `celsius(dict(value=0,code='Cel'))`. Explain why both produce zero.", extension: "Build a small table with a missing value, a compatible unit, and an incompatible unit, and label each processing outcome." },
      takeaway: "Normalize the unit before combining observations and retain how the value was transformed.",
      check: "Why should None stay separate from a valid measurement of zero?",
    },
    {
      goal: "Check a synthetic permission rule using time, role, and purpose.",
      sections: [
        { heading: "Check the grant’s conditions", paragraphs: ["A consent record can document permission for a particular use of information. This fixture models one teaching rule with an active grant, viewer role, and demo purpose. Every condition must pass before this example returns permission."] },
        { heading: "Read the time boundaries", paragraphs: ["UTC is a shared time standard. The datetime helper adds its zero offset, +00:00. The interval starts at 09:00 inclusive and ends at 10:00 exclusive. This makes adjacent intervals easy to distinguish at the boundary."] },
        { heading: "Recheck at the point of release", paragraphs: ["Under a rule that requires permission at delivery, a request accepted at 09:55 can still fail at 10:04 after waiting in a queue. Record which policy and time were checked at both steps so each decision can be explained."] }
      ],
      example: { setup: "An active viewer asks to read for the demo at 09:59 UTC, then again at 10:00 UTC.", steps: ["At 09:59, the time falls inside the interval and role and purpose match. Permit the read. At 10:00, the strict end comparison fails.", "Change the 09:59 purpose to export and deny it despite the valid time. Counting 09:00 through 09:59 gives 60 permitted whole-minute instants."], result: "The lab prints 60. Passing the time check is necessary and role, purpose, and active status must also match." },
      lab: { trace: "Trace `permitted` and the minute loop. The assertions separately cover a permitted time, an expired grant, the wrong purpose, and inactive status.", debug: "If 10:00 passes, inspect the strict comparison with the end time.", challenge: "After the assertions, compare `permitted(utc(\"09:00\"))` with `permitted(utc(\"08:59\"))`. Explain the change at the opening boundary.", extension: "Evaluate a queued demo request at 09:55 and again at 10:04. Record both Boolean results as separate decisions." },
      takeaway: "A synthetic grant applies only to its stated role, purpose, active state, and time interval.",
      check: "Why does a permitted demo read at 09:59 give no permission to export at the same time?",
    },
    {
      goal: "Summarize attempted reads from a synthetic audit trail without copying the content of those reads into the log.",
      sections: [
        { heading: "Record each attempt consistently", paragraphs: ["An audit trail records who tried an action, when, and what outcome was recorded. FHIR defines AuditEvent for exchanging security-related event data. Inspired by that resource, this lab uses its own synthetic log dictionaries with four fields named `actor`, `time`, `action`, and `outcome`."] },
        { heading: "Count denied attempts as well as permitted ones", paragraphs: ["Log both outcomes and select only fields needed for review. A stamp ending in Z is a time in UTC. Leave the supplied note out of the event so the log contains the event summary without that extra content."] },
        { heading: "Distinguish permission from delivery", paragraphs: ["A system may approve 100 requests but deliver only 92 results if eight connections fail. A stable operation ID can link attempts, permission decisions, and delivery records. Distinct event IDs help avoid counting duplicate log messages twice."] }
      ],
      example: { setup: "Record three attempted reads with outcomes False, True, and False.", steps: ["Map the flags to denied, ok, and denied. Count two denied attempts and three total entries.", "Divide 2 by 3 for the denied fraction. If only the success were recorded, the same calculation would report 0 of 1."], result: "The program prints \"2/3 denied\". Counting all attempts makes the recorded fraction interpretable." },
      lab: { trace: "Read the fields placed in `events` by `record`. The assertions check three events, absence of the note, and two denials.", debug: "If notes appear in event rows, check whether the code copies `payload` instead of naming the retained fields.", challenge: "After the assertions, call `record(\"demo\",\"2026-01-01T12:00:03Z\",True,note=\"another synthetic note\")` and recalculate the denied fraction.", extension: "Sketch a separate delivery event that could be connected to an allowed read without storing the observation value." },
      takeaway: "An audit trail explains attempted actions and their documented outcomes with only the relevant fields.",
      check: "What would a log of successful reads alone imply about the denied fraction?",
    },
    {
      goal: "Run a read-only agent on a linked synthetic fixture and show one permitted result, two refusals, and unchanged source records.",
      sections: [
        { heading: "Inspect the linked resources first", paragraphs: ["The fixture contains a Patient and an Observation with a subject link and a Celsius quantity. Use FHIR resource and Observation from this week to identify the patient of the measurement and its unit before asking the agent to read it."] },
        { heading: "Check and record the request", paragraphs: ["The lab uses a simple rule allowing only read requests for Patient/p1. This is a smaller check than the timed rule in Consent. Append each decision as in AuditEvent, then verify the record’s subject link before returning a copy of its quantity."] }
      ],
      example: { setup: "Try read for Patient/p1, read for Patient/p2, and write for Patient/p1 against the same fixture.", steps: ["For the first call, the rule passes and the link matches p1. Return a copy with value 37 and code Cel.", "Reject the read of p2 and the write to p1, and record both attempts. Compare the source with the deep copy from before all calls."], result: "One call returns a measurement and two return None. The source stays identical to its snapshot and the trail shows three policy decisions." },
      lab: { trace: "Trace the policy branch, reference comparison, and quantity copy. The assertions check the returned value, both denials, and equality with the original source snapshot.", debug: "If changing a returned quantity changes the source, check that the result came from `valueQuantity.copy()`.", challenge: "After the assertions, assign the result of `agent(\"read\",\"Patient/p1\")` to a variable and set its value to 0. Compare `before` and `records` again.", extension: "In a copy, change the Observation subject to Patient/p2 and check the result of a read for p1. Explain what the current trail’s flag measures." },
      takeaway: "A useful trace shows the permission decision, the matching subject, and whether the read left source data intact.",
      check: "Why can a rule permit a read while a broken subject link still leaves the caller without a measurement?",
    },
  ],

  [
    {
      goal: "Check that a request handler and a real local database agree on what happens when a job ID is submitted twice.",
      sections: [
        { heading: "Test the boundary between components", paragraphs: ["An integration test runs components together. Here the handler writes to a SQLite database stored in a temporary folder. The database expects a unique job ID through its primary key rule. A successful creation maps to status 201, and a duplicate maps to 409 for conflict."] },
        { heading: "Read back from a separate connection", paragraphs: ["A transaction groups database operations into a commit. A commit makes accepted changes visible to other connections. A fresh reader verifies that one row persisted, so the test checks both returned status and stored effect."] },
        { heading: "Test a failure between writes", paragraphs: ["If job creation and a queue entry are committed separately, a crash can leave a visible job that no worker receives. Test this boundary by deliberately interrupting the operation and reading the committed state from another connection. Week 29’s Durable execution lesson explains how an outbox can keep those writes together."] }
      ],
      example: { setup: "Submit the identifier \"a\" twice to an empty database.", steps: ["The first insert satisfies the primary key constraint and commits. Return 201. The second tries the same key and SQLite raises IntegrityError. Translate it to 409.", "Open the reader and query all IDs. Find one tuple, (\"a\",), holding the single stored identifier."], result: "Two submissions produce one durable job. The database confirms the handler’s reports." },
      lab: { trace: "Follow the two calls and the read in the temporary folder. The assertions check both response codes and the separate reader’s one row.", debug: "If the reader sees nothing after 201, check whether the writer committed before opening the reader.", challenge: "After the row assertion and before the connections close, call `submit(\"b\")` and query IDs with ORDER BY id. Expect two distinct rows.", extension: "In a copy, remove the unique constraint and observe which original assertion catches the change." },
      takeaway: "Test responses and persisted effects at the same component boundary.",
      check: "What does the second database connection verify that the return code alone cannot?",
    },
    {
      goal: "Test a complete export journey with a deadline and inspect the returned file content.",
      sections: [
        { heading: "Exercise the user’s full path", paragraphs: ["An end-to-end test checks a task from its starting interface to the result a user receives. This export fixture models status checks and download inside one function. It advances from queued to running to ready by polling, which means asking for progress repeatedly."] },
        { heading: "Set a finite budget and verify output", paragraphs: ["If the result never reaches ready within the allotted checks, raise a timeout. A successful run must return the expected rows. The fixture advances one step per poll, so its budget counts checks rather than seconds."] },
        { heading: "Distinguish one run’s output from another", paragraphs: ["A cached or old report can have the expected filename. Put a unique value in the submitted fixture and verify that it appears in the result alongside the expected fields. This helps tie the observed content to the test run."] }
      ],
      example: { setup: "Run an export whose third state is ready and whose file is the two lines id and 42.", steps: ["With limit 2, consume queued and running, then raise TimeoutError because ready was never reached.", "With limit 3, the third poll finds ready. Split the file into [\"id\", \"42\"] and return those two lines."], result: "The shorter budget enforces the deadline. The longer run verifies a specific header and data value from the simulated export." },
      lab: { trace: "Read the poll loop and exception handler. The checks verify that two attempts time out and three return the file.", debug: "If a timed-out run returns rows, inspect whether download only runs inside the ready branch.", challenge: "After the original checks, call `export(1)` inside a try/except for TimeoutError. State how many states it can consume before timing out.", extension: "In a copy, change the file data to 73 and see which check catches an unexpected row, then align the expected value to the revised fixture." },
      takeaway: "A complete test checks that the operation finishes within its budget and delivers content from the current run.",
      check: "How does verifying the value 42 strengthen the test beyond checking for a header?",
    },
    {
      goal: "Check a response against what an existing API consumer expects and identify which server changes it can accept.",
      sections: [
        { heading: "Write down fields and meanings", paragraphs: ["An API contract describes valid messages. Here an ID must be a nonempty string and the state must be either queued or done. An enumeration lists the accepted values. A required key must exist and its value must pass the corresponding rule."] },
        { heading: "Decide which changes preserve compatibility", paragraphs: ["A tolerant reader ignores extra fields like `trace` as long as the required fields still agree. Renaming done to complete changes a known value, so an existing consumer rejects it. This resembles optional fields in Week 27’s Event-driven architecture lesson."] },
        { heading: "Include units in the contract", paragraphs: ["A number field can pass its type check even after a change from seconds to milliseconds. A field such as `duration_ms` or an explicit unit makes interpretation clear. Add a sample where the unit matters to the consumer."] }
      ],
      example: { setup: "Compare the original response, an extra trace field, state \"complete\", and an ID of None.", steps: ["The original ID is a nonempty string and done is accepted. An extra trace field leaves those checks unchanged.", "\"complete\" fails membership in the enumeration. None fails the string check even though the ID key is present."], result: "The four outcomes are True, True, False, and False. The caller can accept extra data while enforcing the fields it depends on." },
      lab: { trace: "Follow `accepts` in order and read the result list alongside the four fixtures. The assertion checks their exact order.", debug: "If None is accepted, separate presence of the ID key from the type and length of its value.", challenge: "After the assertion, call `accepts(dict(base,id=\"\"))` and `accepts(dict(base,state=\"queued\"))`. Explain both results.", extension: "Add an explicit `duration_ms` field and a check on its unit or interpretation in a toy response contract." },
      takeaway: "A contract covers required structure, field types, allowed values, and agreed meaning.",
      check: "Why can the consumer accept trace but reject complete?",
    },
    {
      goal: "Reconstruct one request’s path from an interleaved log using its correlation ID.",
      sections: [
        { heading: "Carry the same identifier across stages", paragraphs: ["A correlation ID connects events from one operation. When an API sends work to a queue, include the ID in the envelope, the small message carrying the request’s context. The worker can emit another event with that same ID."] },
        { heading: "Filter before measuring time", paragraphs: ["Use A to select its log entries before subtracting timestamps. This lab has one simulated clock and records milliseconds. Elapsed time measures the difference between the final and first timestamp."] },
        { heading: "Account for overlapping work", paragraphs: ["A span is a timed part of a request. Admission taking 10 ms followed by parallel tasks of 80 and 50 ms and then 20 ms of synthesis takes 10 + 80 + 20 = 110 ms. The two parallel spans overlap, so adding all four durations overstates the wait."] }
      ],
      example: { setup: "Request A logs API at 0 ms, queue at 8 ms, and worker at 20 ms. B events appear in between.", steps: ["Select A’s entries by the first field. Measure 8 − 0 = 8 ms to the queue and 20 − 8 = 12 ms to the worker.", "Add 8 + 12 or compute 20 − 0. Both give 20 ms for A’s logged interval."], result: "A’s path is API, queue, worker. Adjacent rows in the full log can belong to a different request and would give the wrong timing." },
      lab: { trace: "Trace how `emit` writes tuples and how the comprehension filters them. The assertions check the order and full interval.", debug: "If a trace seems implausible, check that the ID is carried through both the queue envelope and the worker log.", challenge: "After the assertions, build the B trace using `log`. Compute its two stage intervals and total.", extension: "Sketch parallel retrieval and inference events and mark which timestamps bound the user’s wait." },
      takeaway: "An operation-wide ID makes a single request’s timeline visible inside shared logs.",
      check: "Why does using neighboring records in the combined log mix up request timing?",
    },
    {
      goal: "Build a repeatable release archive and verify that its fingerprint changes when its source changes.",
      sections: [
        { heading: "Control archive metadata", paragraphs: ["A release artifact is the packaged build you can test or ship. Archive tools can include timestamps and file order, so identical source files may generate different bytes. Here `ZipInfo` supplies a fixed default timestamp and paths are written in sorted order."] },
        { heading: "Hash the exact packaged bytes", paragraphs: ["Use SHA-256 as in Week 25’s Continuous delivery lesson. The digest is printed as hexadecimal, a base-16 representation, with 64 characters. Compare digests to verify which archive a test or staging system used."] },
        { heading: "Record related components in a manifest", paragraphs: ["A release manifest lists the versions that were tested together, such as the prompt, embedding encoder, retrieval index, and configuration. This lets an operator understand what changed even when the application files stayed the same."] }
      ],
      example: { setup: "Package app.py containing x=1 and VERSION containing 1.0.", steps: ["Sort the two paths and write both files with fixed metadata. Reverse the input dictionary order and package again. Sorting restores the same write order and digest.", "Change app.py to x=2 and package the same two paths again. The bytes of that entry now differ and so does the digest."], result: "The digest length is 64. Its value is stable for this repeated build and can distinguish the changed source." },
      lab: { trace: "Read `sorted(files)` and the digest calculation. The assertions compare reversed input order and a changed source.", debug: "If reversing entries changes the result, inspect both the write order and the timestamp used for each entry.", challenge: "After the assertions, compare `first` with `package({**files,\"VERSION\":\"1.1\"})`. Explain why changing a version file counts as changed content.", extension: "Write a manifest for a small retrieval service naming which release files and index snapshot must travel together." },
      takeaway: "Stable build inputs and metadata make tested artifacts easier to identify and reproduce.",
      check: "Why can the same source files produce different digests with another archive procedure?",
    },
    {
      goal: "Stage a command-line worker in a temporary folder and verify the installed candidate’s success and failure paths.",
      sections: [
        { heading: "Stage the file and exercise the boundary", paragraphs: ["A command-line worker reads inputs from standard input, the stream supplied by another program, and sends results to standard output. Staging writes the candidate to a temporary folder. The test launches that exact file in a child Python process to exercise the Week 31 Integration test and End-to-end test boundaries."] },
        { heading: "Check the contract and the operation ID", paragraphs: ["The API contract here expects an ID that passes Python’s truth test and a text string in JSON. The passing example uses a nonempty ID string. On success the worker keeps the ID for correlation and joins words with single spaces. A parsed JSON object with a missing or falsey ID or a missing or non-string text value triggers exit code 2. Malformed JSON raises an error during parsing, and JSON values such as a list or null fail when the code tries to call `job.get`. This staging evidence attaches to the worker file being considered as a release artifact."] }
      ],
      example: { setup: "Send {\"id\":\"A\",\"text\":\"a   b\"} and then an empty job dictionary.", steps: ["Parse the first JSON input, check both fields, and split its text into [\"a\", \"b\"]. Join them as \"a b\" and return the same ID with exit status 0.", "The empty dictionary fails the contract and produces exit status 2. Check both results from the launched worker."], result: "The staging run prints \"v1 passed staging\". The installed worker returns the expected content and rejects the JSON object with missing fields." },
      lab: { trace: "Read how `run` passes JSON as input and captures the subprocess reply. The assertions inspect exit status and parsed output.", debug: "If stdout will not parse as JSON, inspect `res.stdout` and `res.stderr` separately. Diagnostic text on stdout can break the client’s parse.", challenge: "After the assertions and inside the temporary folder block, try `run({\"id\":\"B\",\"text\":42})` and compare its return code with 2.", extension: "Inside the same block, run a job with leading and trailing whitespace and confirm that the returned ID and normalized text match your expected result." },
      takeaway: "Treat the staged file as ready for the next review step when its acceptance and rejection paths both match the contract.",
      check: "Why must the test check the numeric exit status as well as stdout?",
    },
  ],
  [
    {
      goal: "Write an executable README example that a reviewer can run without downloading a model.",
      sections: [
        { heading: "Start with a small meaningful result", paragraphs: ["A README introduces a project and tells a reader how to run or verify it. Week 9’s Recall@k lesson measures the fraction of relevant documents found in a result list. A tiny calculation can demonstrate this measure using only document IDs."] },
        { heading: "Test the example as written", paragraphs: ["Python’s doctest reads examples from a function’s documentation string. It runs the code following >>> and compares its result with the expected line. Use sets to count distinct IDs and keep the empty-reference case explicit because division by zero is undefined."] },
        { heading: "Give maintainers the context behind the demo", paragraphs: ["Show the fastest route to a reproducible result first. Then include the assumptions, dataset, and known failure cases so a maintainer can judge how far the example generalizes."] }
      ],
      example: { setup: "Retrieved IDs are b and c. Relevant IDs are a and b.", steps: ["The shared set is {b}, so the numerator is one. The reference set has two distinct IDs, so divide 1 by 2.", "For empty references the denominator would be zero. Return None and have the documentation test check `is None`."], result: "Recall is 0.5 for the first example and undefined for the second. The two doctests give concrete checks for both behaviors." },
      lab: { trace: "Read the examples inside `recall` and check where `testmod` returns its counts. The assertion requires two examples and no failures.", debug: "If the empty case returns 0, inspect whether the method distinguishes no relevant documents from retrieving none of a known set.", challenge: "In a copy, add a third doctest for `recall([\"b\",\"b\"],[\"a\",\"b\"])` with expected 0.5, and update the attempted count to three.", extension: "Draft a README command that runs this Python file and show what the reviewer should see when all examples pass." },
      takeaway: "Executable documentation links a small claim to a check readers can repeat.",
      check: "Why do two retrieved copies of b still count as only one relevant document found?",
    },
    {
      goal: "Record why a design wins under stated priorities and when that decision should be revisited.",
      sections: [
        { heading: "Describe the context and trade-offs", paragraphs: ["An architecture decision record, or ADR, documents a choice, the options considered, and the consequences. This example compares a pipeline for straightforward steps with a graph for branching paths, building on Week 13’s Workflow lesson and Week 15’s Conditional edge lesson."] },
        { heading: "Make the priorities explicit", paragraphs: ["Give each design a score from 1 to 5 for simplicity and flexibility. Multiply by the importance of each criterion, then add. A 70% simplicity weight leaves 30% for branching. The scores illustrate an argument and depend on how the criteria were chosen."] },
        { heading: "Write a concrete trigger for review", paragraphs: ["A choice can expire when needs change. An in-process queue loses pending tasks if its worker stops. The first requirement to survive replacement is a clear trigger to reconsider it, even with unchanged traffic."] }
      ],
      example: { setup: "The pipeline scores 5 for simplicity and 2 for flexibility. The graph scores 2 and 5 respectively.", steps: ["At 70% simplicity, compute 5 × 0.7 + 2 × 0.3 = 4.1 for the pipeline. The graph gives 2 × 0.7 + 5 × 0.3 = 2.9.", "At 50%, each design has the same 3.5 average. At 30% simplicity, the earlier winners reverse."], result: "The preferred design changes when branching becomes the larger priority. The ADR can preserve the reason behind the original choice." },
      lab: { trace: "Read each `score` term and compare both designs at the stated weights. The assertions cover the pipeline’s higher score and the tie.", debug: "If higher simplicity favors the graph, check that the first value in each pair receives the simplicity weight.", challenge: "After the assertions, call `compare(60)` and calculate its two scores before reading the output.", extension: "Write a one-paragraph ADR including a measurable condition under which branching would matter enough to reconsider the pipeline." },
      takeaway: "Record the trade-off and decision criteria so a later reader can see when the choice still fits.",
      check: "What changes in the recommendation when simplicity drops below half the weight?",
    },
    {
      goal: "Compare a baseline and candidate on the same tasks and show both the improvement and its price.",
      sections: [
        { heading: "Use a common set of cases", paragraphs: ["A benchmark report states the test conditions, measured outcomes, and differences. The baseline is the current comparison point. Both versions attempt the same 20 cases so differences can be inspected case by case, as in Week 25’s Model registry lesson."] },
        { heading: "Record cost per successful case", paragraphs: ["Add the cost of all attempts and divide by successes, using the same idea as Week 28’s Model router. Report success rate and unit cost together. A candidate can improve one measure while costing more on the other."] },
        { heading: "Inspect cases where the models disagree", paragraphs: ["The important differences are the cases one system solves and the other misses. Check for repeated templates or ambiguous expected answers. Similar cases may act like one source of evidence even if they appear as several rows."] }
      ],
      example: { setup: "The baseline wins on cases 1–15 at two cents per attempt. The candidate wins on 3–19 at three cents per attempt.", steps: ["Identify four new wins, 16–19, and two losses, 1–2. Compare 15/20 = 75% with 17/20 = 85%.", "Divide total spend by successes. Baseline is 40 ÷ 15 ≈ 2.67 cents and candidate is 60 ÷ 17 ≈ 3.53 cents per success."], result: "The candidate gains ten percentage points on this fixture with a higher cost per success." },
      lab: { trace: "Read the two set differences and the report loop. The assertions check gains, losses, and membership in the test set.", debug: "If the gain appears to be six, examine which wins are shared before counting only the new ones.", challenge: "After the original loop, print `sorted(base & new)` and `sorted(cases - (base | new))` to identify shared successes and shared failures.", extension: "Write a report sentence including the fixture size, both rates, and one case where each version failed." },
      takeaway: "Keep the denominator, cost assumptions, and changed cases visible behind a benchmark claim.",
      check: "Why can a version that solves more cases still cost more per success?",
    },
    {
      goal: "Repeat a seeded simulation and distinguish an unchanged assumption from sample-to-sample variation.",
      sections: [
        { heading: "Make the run repeatable", paragraphs: ["Reproducibility means another run can repeat an experiment from the recorded code, inputs, environment, and settings. A seed is the starting value for a pseudo-random generator. Python’s `Random(seed)` gives this function its own repeatable stream."] },
        { heading: "Change a seed to measure variation", paragraphs: ["The simulation marks a case correct when a draw is smaller than 0.8. Each run divides successes by 20. A different seed changes the sequence of draws while leaving the assumed success probability at 0.8."] },
        { heading: "Fingerprint the inputs that matter", paragraphs: ["Hashing filenames alone misses changed labels. Hashing file bytes can detect changed labels and changed row order. Note whether the order matters because a program can learn differently from an altered order even with the same seed."] }
      ],
      example: { setup: "Run 20 simulated cases each with seeds 7, 8, and 9.", steps: ["Count 18, 16, and 17 successes and divide by 20 to get 0.90, 0.80, and 0.85. Repeat seed 7 to get 18 successes again.", "Take the mean of the three observed rates to get 0.85. The squared deviations from 0.85 are 0.0025, 0.0025, and 0. Divide their sum by two, one less than the number of runs, to get a sample variance of 0.0025."], result: "The seeded run repeats exactly. The three observed rates vary around the assumed 0.8, and their small sample does not make 0.85 a new model setting." },
      lab: { trace: "Read how `trial` creates a generator and how the statistics are printed. The assertions check repeatability for seed 7 and valid bounds for all rates.", debug: "If values change when repeating a seed, check that a new generator is initialized inside every trial.", challenge: "After the assertions, print `trial(8)` twice and compare both calls with `rates[1]`.", extension: "Run several more seeds and compare their mean with 0.8. Record the number of trials and seeds in a short reproducibility note." },
      takeaway: "Record enough inputs to rerun a result and use multiple runs to see how much it varies.",
      check: "Why can observed fractions differ across seeds even though the code always compares with 0.8?",
    },
    {
      goal: "Use a small capacity estimate to explain a concrete design choice in an interview.",
      sections: [
        { heading: "Restate the workload and quantities", paragraphs: ["Concurrency is the number of requests in flight at once. For a stable workload, Little’s law says average concurrency equals arrival rate multiplied by mean time in the system. Requests per second times seconds gives a number of requests."] },
        { heading: "Turn a mean into a worker decision", paragraphs: ["A replica is one running instance. If it can handle ten concurrent requests but you target 75% occupancy, count 7.5 slots per replica for the planning estimate. Divide average concurrency by this usable estimate and round up, as in Week 28’s Capacity planning. Add a spare separately for one failure."] },
        { heading: "Tie the arithmetic to a constraint", paragraphs: ["At 20 requests/s, storing 4 KB of metadata per request creates 1,728,000 records per day. At decimal units that is about 6.9 GB per day, or roughly 207 GB in 30 days before index and replication overhead. The estimate helps explain a retention choice."] }
      ],
      example: { setup: "Estimate replicas for 120 requests/s with a mean time of 0.25 seconds and ten slots per replica.", steps: ["Calculate 120 × 0.25 = 30 concurrent requests on average. Calculate 10 × 0.75 = 7.5 usable slots per replica.", "Divide 30 by 7.5 to get four active replicas. Add one spare to provision five replicas total."], result: "The estimate gives a starting point. Load testing from Week 26 can show whether it also meets the latency goal under bursts." },
      lab: { trace: "Trace the units and `ceil` in `replicas`. The assertions compare 120 requests/s with 121, and the print loop adds a spare.", debug: "If you calculate a fractional replica, keep the fraction in the division and round up only the final worker count.", challenge: "After the assertions, call `replicas(120,.5)` and add one spare. Explain the effect of doubled mean time.", extension: "Write a brief interview answer including a volume assumption, your replica estimate, and a measurement that could change it." },
      takeaway: "Use estimates to connect an assumption to a decision and name how you would test that assumption.",
      check: "Why does increasing from 120 to 121 requests/s add a replica in this model?",
    },
    {
      goal: "Package a portfolio demo with a README backed by a small result file and three interview prompts.",
      sections: [
        { heading: "Tie the claim to the fixture", paragraphs: ["Write a small JSON file of labeled outcomes and a README stating the measured rate and the sample size. This uses the README and Benchmark report lessons. A reviewer can reproduce the claim without credentials or a large toolchain."] },
        { heading: "Prepare to explain the trade-offs", paragraphs: ["Recompute the rate from the file as in Reproducibility. Explain how the failure can be reproduced, what changes at ten times the load, and what risk remains after the test. Use the Technical interview lesson to turn each answer into a stated observation or estimate."] }
      ],
      example: { setup: "Store four outcomes [1, 1, 0, 1] and write a claim of 75% on four synthetic cases.", steps: ["Load the JSON and count three successes in four cases. Divide 3 by 4 to get 0.75.", "Format the value as \"75%\" and find it in the README. Connect the single zero to the prompt about reproducing the failure."], result: "The assertion supports the documented rate for these four cases. The prompts exercise how to explain the result and its limits." },
      lab: { trace: "Follow the writes, the JSON reload, and the formatted `claim`. The assertion checks that the README contains that value.", debug: "If the claim differs, compare the actual list with the README’s number and use the same denominator.", challenge: "In a copy, change one success to a failure and predict the new claim. Run with the old README, then revise it to state the measured 50%.", extension: "After the assertions and within the temporary folder, add a short note recording the failing case index and a question about testing higher load." },
      takeaway: "A portfolio claim is easier to verify when it names the fixture and includes the evidence needed to recompute it.",
      check: "What can a reviewer conclude from the result, given that it covers four synthetic cases?",
    },
  ],

  [
    {
      goal: "Reconstruct what an electronic health record showed at a particular time, then put visible events in care order.",
      sections: [
        { heading: "Separate what happened from when it was known", paragraphs: ["An electronic health record (EHR) organizes information about a person’s care over time, potentially across settings. A sample can be collected well before its result is available. Keep the occurrence time and availability time as distinct fields."] },
        { heading: "Build the view as it existed then", paragraphs: ["First decide which events were known by the cutoff. Order those visible events by occurrence so the story of care reads naturally. This keeps a later result from turning up in a view that represents an earlier decision."] },
        { heading: "Keep the source behind a copied fact", paragraphs: ["If a local allergy entry is imported into another view, two records may describe the same original assertion. Preserve the source ID and import relationship so the two rows do not imply two independent confirmations."] }
      ],
      example: { setup: "The visit occurred at 9 and was known at 10. The sample was collected at 8 but reported at 13. Follow-up occurred and was known at 11.", steps: ["At 12 the known times 10 and 11 pass, but 13 does not. The timeline gives visit and follow-up.", "By 14 all three pass. Sorting by occurrence puts the sample at 8 ahead of the visit at 9 and follow-up at 11."], result: "The sample appears first in the later view while remaining absent in the earlier one." },
      lab: { trace: "Read the event triples as occurrence, known time, and name. The assertions compare the noon timeline and the first event at 14.", debug: "If the sample appears at noon, check that the condition uses `known`, not the time collected.", challenge: "After the assertions, print `timeline(10)` and `timeline(13)`. Identify which events become visible exactly at those cutoffs.", extension: "Add a synthetic corrected sample with its own availability time and describe how you would choose which version to display." },
      takeaway: "Use occurrence time for sequence and availability time to reconstruct what people could know.",
      check: "Why is the earliest event missing from the noon view?",
    },
    {
      goal: "Count two orders and total three charges for the same visit without duplicating any charge.",
      sections: [
        { heading: "Recognize an encounter and its details", paragraphs: ["An electronic medical record (EMR) is the digital chart used by a practice or organization to document care. An encounter is an interaction such as a particular visit. Orders request services or tests. Charges are financial records. Both lists can contain several entries for the same encounter."] },
        { heading: "Count each kind at the intended level", paragraphs: ["A join matches rows on a shared key. Joining every order to every charge for V1 pairs each charge with both orders. Sum charges and count orders separately for V1, then combine those summaries at the visit level."] },
        { heading: "Keep visit identity separate from document revisions", paragraphs: ["A note can have draft, signed, and amended versions. These are revisions of a document about one encounter. Keep the stable encounter key and select the appropriate revision for the report’s cutoff."] }
      ],
      example: { setup: "Visit V1 has orders L1 and L2 and amounts 300, 500, and 200.", steps: ["Pair each of two orders with three charges and get six rows. The joined sum counts the 1,000 total twice and gives 2,000.", "Sum the three charges once to get 1,000. Separately count the two orders and attach both results to V1."], result: "The output is V1 with 2 orders and 1,000 charge units. Counting at the visit level avoids inflated totals." },
      lab: { trace: "Read the nested loop in `wrong` and contrast it with the one-loop `amount`. The assertion verifies both numbers.", debug: "If the total is a multiple of what you expect, inspect how many times a single charge appears in the joined rows.", challenge: "After the assertion, append `(\"V2\",900)` to `charges` and rerun the expression filtering by V1. Explain why the total stays 1,000.", extension: "Build a dictionary of encounter totals for both V1 and V2, then combine it with a dictionary of order counts." },
      takeaway: "Summarize records according to their own relationship to the encounter before reporting them together.",
      check: "What would happen to the naïve charge total if V1 had three orders?",
    },
    {
      goal: "Decide whether a synthetic exchange request has both a verified person match and an approved route.",
      sections: [
        { heading: "Identify records across organizations", paragraphs: ["Health information exchange (HIE) is the sharing of health information between organizations. Facility A’s key 3 and B’s key 8 map to the same synthetic person P through a crosswalk, as in Week 30’s Patient resource lesson."] },
        { heading: "Check who may exchange and why", paragraphs: ["For this fixture, a person match is one condition. The other is a route that specifies the sending facility, receiving facility, and purpose. The only route allows A to share with B for care."] },
        { heading: "Evaluate the identity check independently", paragraphs: ["A loose demographic match can link two different people, while an overly strict rule can miss the same person after a name change. Review candidate pairs against separately verified labels to see both kinds of errors."] }
      ],
      example: { setup: "A/3 requests B/8 for care, C/1 for care, and B/8 for a survey. All three destination keys map to P.", steps: ["For the B care request, the person matches and (A, B, care) is approved. Permit it.", "The C care request has no A-to-C route, and the survey has no A-to-B survey route. Reject both."], result: "The results are True, False, and False. A verified identity link alone does not authorize sharing." },
      lab: { trace: "Follow the identity lookup and route tuple in `allowed`. The assertions check the three requests and two unknown identities.", debug: "If two unrecognized local keys are treated as a match, check for the explicit guard against None.", challenge: "After the assertions, call `allowed((\"B\",8),(\"A\",3),\"care\")`. Explain why reversing the direction changes the decision.", extension: "Add one synthetic purpose-specific route and use the same identity pairs to show which requests change." },
      takeaway: "A permitted exchange requires the intended person and a route approved for that direction and purpose.",
      check: "Why does knowing that C/1 maps to P still leave the care request denied?",
    },
    {
      goal: "Validate the sequence of a referral and find which wait accounts for most of its turnaround.",
      sections: [
        { heading: "Name the workflow states", paragraphs: ["A clinical workflow is the sequence of actions used to provide or coordinate care. A referral asks another service or specialist to handle part of that care. The fixture records when it opens, is sent, is received, and is assigned."] },
        { heading: "Measure the intervals separately", paragraphs: ["Check that all expected states occur in order and that timestamps never move backward. Then subtract adjacent timestamps. This separates preparation from wait after sending and time to assign after receipt."] },
        { heading: "Relate backlog to time", paragraphs: ["Week 32’s Technical interview lesson introduced Little’s law. If a stable workflow receives 12 referrals per day and has 24 open on average, its average time in the workflow is 24 ÷ 12 = two days. Use the same start and end points for all counts."] }
      ],
      example: { setup: "A referral opens at minute 0, is sent at 5, is received at 35, and is assigned at 42.", steps: ["Check the state list and nondecreasing timestamps. The three intervals are 5, 30, and 7 minutes, and the total is 42.", "Divide the 30-minute send-to-receive interval by 42. About 71% of elapsed time falls there."], result: "The exercise locates the longest interval. Removing the five minutes of preparation would still leave 37 minutes if the other intervals stayed fixed." },
      lab: { trace: "Read how `valid` compares the state names and uses `zip` on adjacent pairs. The assertions accept the full sequence and reject one with missing steps.", debug: "If a skipped event passes, inspect whether you compare the whole state sequence.", challenge: "After the assertions, call `valid([(0,\"open\"),(5,\"sent\"),(4,\"received\"),(42,\"assigned\")])`. Identify which check rejects it.", extension: "Model receipt at minute 15 and assignment at 22 with the same seven-minute assignment interval. Compute the new queue share and total." },
      takeaway: "A workflow trace shows which step consumes time and whether the event sequence is complete.",
      check: "Why does removing a minute of preparation have less effect than removing ten minutes of waiting?",
    },
    {
      goal: "Connect an imaging order, study, and report while counting each image instance once.",
      sections: [
        { heading: "Learn the imaging levels", paragraphs: ["A picture archiving and communication system (PACS) stores and shares medical images. A study groups images from one examination. A series groups related images within a study. An instance is an individual stored object, and its identifier can distinguish it from a repeated transfer."] },
        { heading: "Match the report and count distinct instances", paragraphs: ["The order names the study it requested and the report records which study it describes. Count unique instance IDs per series using sets. The toy keys stand in for identifiers used in DICOM, the format covered in Week 36."] },
        { heading: "Estimate transfer separately from lookups", paragraphs: ["A metadata request might send only labels or IDs. Transferring a 240 MB study on a sustained 20 megabit/s link takes at least 240 × 8 ÷ 20 = 96 seconds in decimal units. Overhead or competing traffic can add time."] }
      ],
      example: { setup: "Order O4 and the draft report refer to study S. The transfers are A/1, A/1, A/2, and B/3.", steps: ["Add A/1 once to its series set. The repeated transfer leaves the set unchanged. Add A/2 and B/3 to their corresponding sets.", "Count two instances for A and one for B. Check that the order and report both use study S even though the report status is draft."], result: "The archive records three unique instances from four transfers, organized as two in series A and one in B." },
      lab: { trace: "Follow the sets and the order-to-report assertion. The report status field is printed separately from the counts.", debug: "If there are three instances in A, check whether you appended duplicates to a list instead of adding to a set.", challenge: "After the assertions, add instance 3 to series B again, then add instance 4. Print the B count after each addition.", extension: "Estimate transfer time for the same synthetic study at 40 megabit/s and name an assumption that affects that estimate." },
      takeaway: "Use stable study and instance identifiers to trace records and distinguish repeated messages from new content.",
      check: "Why does a repeated upload increase messages received without increasing distinct instances?",
    },
    {
      goal: "Follow a synthetic report to its patient and check that a repeated financial event does not double the charge.",
      sections: [
        { heading: "Connect records using their identifiers", paragraphs: ["The EHR and PACS lessons showed that different clinical records describe different parts of care. Start at report R and follow its link to study S. From S, follow the link to visit E, then use E to find patient P."] },
        { heading: "Keep a separate financial view", paragraphs: ["As in EMR, count a charge once at the level where it was recorded. Replaying the same event key with identical content is allowed, following Week 27’s Event-driven architecture example. The financial view selects charge records without copying report content into them."] }
      ],
      example: { setup: "The event list contains E, S, R, and two identical entries for charge C of 500.", steps: ["Insert events by key. When C repeats, its content matches the existing value, so the dictionary still has one C.", "Look up R to find S, S to find E, and E to find P. Filter the log to charges and sum the one amount of 500."], result: "The printed output identifies P as the patient for report R and lists a single bill entry C for 500." },
      lab: { trace: "Trace the duplicate assertion in the loop and the report chain after it. The final assertion checks the link to P and the financial total.", debug: "If replay doubles the amount, inspect whether bills were built from raw messages or the keyed log.", challenge: "In a copy, change the second C to 600 and predict which assertion fails before any bill is totaled.", extension: "After the assertions, assign `log['C2'] = ('charge', 200)` and rerun the comprehension that builds `bills`. Verify that it contains only C and C2 and totals 700." },
      takeaway: "Record links and stable event keys let you reconstruct the care path and count each charge once.",
      check: "Why does changing the repeated C amount cause a different result from repeating the same 500?",
    },
  ],
  [
    {
      goal: "Check the request URLs in a synthetic FHIR transaction entry list before committing any records.",
      sections: [
        { heading: "Read each entry as a request plus its resource", paragraphs: ["A FHIR Bundle groups resources or interactions. A transaction Bundle in FHIR R4 has a Bundle wrapper whose `type` marks the entry list as a transaction, meaning the changes succeed or fail as a group. The lab models just that list of entries. Each entry includes a resource and a request with a PUT method and a URL naming its target."] },
        { heading: "Stage changes and commit only after validation", paragraphs: ["The mock check compares each request URL with the resource type and ID. It reads the URL field and leaves the method and full Bundle structure outside this check. Store matching entries in a temporary dictionary. If any URL fails, return False before copying staged records to the database. This adds transaction-level behavior to the reference checks in Week 30’s FHIR resource lesson."] },
        { heading: "Keep search counts separate from entry counts", paragraphs: ["A search bundle can include matching records and related records returned for context. Ten matching observations plus two included patients can produce twelve entries. Inspect the search mode and distinguish page size from reported total matches."] }
      ],
      example: { setup: "The entry list contains Patient/p1 and Patient/p2, with the second request URL changed to Patient/p3.", steps: ["The first URL matches its resource and stages p1. The second targets p3 while the resource identifies p2, so validation returns False.", "Skip the database update and check its length. The earlier staged p1 did not reach the database."], result: "The output \"Committed 0\" shows that the simulated transaction rejected the entire group." },
      lab: { trace: "Read the URL comparison and where `db.update(stage)` runs. The assertion checks both rejection and the empty database.", debug: "If p1 remains after failure, check for an update to `db` inside the validation loop.", challenge: "After the assertion, set `rows[1][\"request\"][\"url\"] = \"Patient/p2\"`, run `apply(db,rows)`, and print the two committed keys.", extension: "Start a new dictionary containing p9 and repeat the failing transaction. Verify that the existing entry is preserved." },
      takeaway: "Validate the full transaction before publishing any of its changes.",
      check: "Why is a report of zero committed entries meaningful even though the first request passed?",
    },
    {
      goal: "Follow a mock SMART on FHIR exchange and explain why its session and proof both have to match.",
      sections: [
        { heading: "Connect the app session to its launch", paragraphs: ["SMART on FHIR describes how apps launch and receive permission to access FHIR data. The app sends a state value when it requests authorization. The authorization server returns that value when it redirects the browser back to the app. The app compares it with the saved state to match the response to its launch. The fixture uses session-7 for this comparison."] },
        { heading: "Compare a verifier with its earlier challenge", paragraphs: ["In proof key for code exchange, or PKCE, the app keeps an original string called a verifier and sends a derived challenge with the authorization request. It later sends the verifier when exchanging the authorization code for a token. In the lab, `v.encode('ascii')` converts the verifier string to bytes for SHA-256. URL-safe Base64 and padding removal produce the challenge as bytes, stored in `sent`."] },
        { heading: "Keep the active chart tied to the current launch", paragraphs: ["A second app launch can select a different patient. Clear the previous chart context until the new launch resolves so a new grant does not inherit the old patient selection."] }
      ],
      example: { setup: "Use a verifier of 43 a characters and its challenge. Try proof and state values against the stored challenge and session.", steps: ["The hash has 32 bytes, or 256 bits. At six bits per Base64url character, round 256 ÷ 6 up to 43 once padding is removed.", "A different state fails even with the right proof. A different proof produces a different challenge and fails even with the right state. The original pair passes."], result: "The lab prints \"Mock grant True\" for the matching pair. The function compares a synthetic state string and challenge bytes. A protocol exchange and verifier-length validation are outside this mock." },
      lab: { trace: "Trace `challenge` and the two comparisons in `simulate`. The assertions check the challenge length in bytes, a different session, and a different verifier.", debug: "If a different verifier passes, check whether the function recomputes its challenge and compares it with `sent`.", challenge: "After the assertions, call `simulate(\"session-7\",\"a\"*42)` and `simulate(\"other\",fixture)`. Name the failed comparison for each. The 42-character verifier fails because its computed challenge differs.", extension: "Sketch two simulated launches with different patient selections and mark when the app can use each one." },
      takeaway: "Tie the authorization result to the initiating session and the proof associated with it.",
      check: "Why does a correct session value still fail with a different verifier?",
    },
    {
      goal: "Resolve an Observation’s subject using the full resource reference and check that it names a Patient.",
      sections: [
        { heading: "Use the typed identity", paragraphs: ["A resource reference is a pointer from one FHIR record to another. The subject field of an Observation says whom it concerns. Read Patient/p1 as a resource type plus ID, as in Week 30’s FHIR resource lesson. A Practitioner is a healthcare professional record and may share the same ID suffix."] },
        { heading: "Verify the resource you found", paragraphs: ["Look up the complete reference in `cache`. If the entry is absent or has the wrong type for this exercise, return None. Validating the full link preserves meaning even when two record types use the same short ID."] },
        { heading: "Choose the right revision", paragraphs: ["A link such as Observation/o7 may resolve to the current revision. Where versioned reads are supported, Observation/o7/_history/2 asks for revision 2. Historical reports can use the older reference to show which value supported the original decision."] }
      ],
      example: { setup: "The cache holds Patient/p1 and Practitioner/p1. Try both references and missing Patient/p2.", steps: ["Patient/p1 resolves to a Patient entry, so return it. Practitioner/p1 resolves to a record but fails the expected type comparison.", "Patient/p2 is absent, so return None as well. The identical suffix p1 never decides which entry to choose."], result: "The printed record is the patient p1. A valid-looking reference can fail because its target is missing or of a different type." },
      lab: { trace: "Follow the nested dictionary lookup in `patient`. The assertions check a missing patient and a practitioner.", debug: "If a practitioner is returned, check the final `resourceType` guard.", challenge: "After the assertions, call `patient({\"subject\":{}})` and `patient(obs(\"p1\"))`. Explain why both miss.", extension: "Add a synthetic Patient/p2 to the cache and repeat the missing-target check in a new print after the original assertions." },
      takeaway: "Use the complete typed reference and confirm that it fits the caller’s expected role.",
      check: "What ambiguity would looking up only p1 introduce?",
    },
    {
      goal: "Check a synthetic local registration rule that adds constraints to a base FHIR record.",
      sections: [
        { heading: "Read the local rule", paragraphs: ["A FHIR profile tailors a resource’s rules for a particular implementation. The toy clinic requires exactly one registration identifier with a particular system and a nonblank value. A system identifies the issuer, as in Week 30’s Patient resource lesson."] },
        { heading: "Count the matching identifiers before checking the value", paragraphs: ["Filter identifiers to the registration system. Other identifiers can coexist without counting toward the one allowed local identifier. If there is one local entry, strip surrounding whitespace and require some value to remain."] },
        { heading: "Check inherited requirements as well", paragraphs: ["A differential lists how a profile changes its parent rules. A snapshot contains the combined structure after inheritance. Use the intended version and its dependencies when checking a real profile so inherited constraints are included."] }
      ],
      example: { setup: "Let a be the registration identifier \"7\" and b an identifier from another system. Test [], [b], [a,b], and [a,a].", steps: ["The empty list and [b] both yield zero local entries, so fail. [a,b] yields one local entry with nonblank value 7, so pass.", "[a,a] yields two local entries, so fail even though their values match."], result: "The list [False, False, True, False] shows that the rule counts local entries and checks the one local value." },
      lab: { trace: "Read the filter and the `and` condition in `valid`. The assertion checks the four fixtures in order.", debug: "If [a,b] fails, check whether you counted every identifier instead of the ones from `system`.", challenge: "After the assertions, call `valid([dict(a,value=\"   \")])` and explain the effect of `strip()`.", extension: "Add a second local rule in a copy and state whether it changes allowed values or the number of entries." },
      takeaway: "A profile can limit which identifier systems and values satisfy a local requirement.",
      check: "Why do two matching identifiers fail while one local and one other identifier pass?",
    },
    {
      goal: "Decide whether a synthetic scope permits an operation for the patient named in the grant.",
      sections: [
        { heading: "Read what the permission covers", paragraphs: ["A scope is a label for access granted to an application. In the fixture, `patient/Observation.rs` covers read and search for Observation resources tied to a selected patient. The `.rs` suffix represents the two actions here."] },
        { heading: "Check the requested action and patient together", paragraphs: ["The grant names p1. For every request, check that a patient context exists, the requested patient matches, the expected scope is present, and the action is allowed. This extends the role and purpose checks in Week 30’s Consent lesson with resource and action checks."] },
        { heading: "Keep search metadata inside the grant", paragraphs: ["If a patient grant allows three of eight stored observations, return only those three in results and counts. An unrestricted total can reveal records the caller may not access."] }
      ],
      example: { setup: "The grant covers p1 with scope patient/Observation.rs. Check read p1, search p1, update p1, and read p2.", steps: ["Read and search match both the patient and interactions. Update has the right patient but an unsupported interaction.", "Read p2 uses an allowed interaction for the wrong patient. Mark that request denied."], result: "Two of four requests pass. Each refusal names a different dimension of the grant." },
      lab: { trace: "Follow the four conditions in `allowed` and read the output in trial order. The assertion covers the two permissions and two refusals.", debug: "If update passes, check membership of `op` in the allowed action set.", challenge: "After the assertions, call `allowed({\"patient\":\"p1\",\"scopes\":set()},\"read\",\"p1\")` and name the failed condition.", extension: "Create a second synthetic grant for p2 and check the same trials, then discuss how a search would restrict counts for each grant." },
      takeaway: "Resource scope, allowed interaction, and selected patient all shape an access decision.",
      check: "Why can a permitted search for p1 still exclude observations belonging to p2?",
    },
    {
      goal: "Trace a synthetic chart read from the supplied token to the released Observation, including refusal and integrity checks.",
      sections: [
        { heading: "Check the request context before fetching a result", paragraphs: ["The SMART on FHIR and Scope lessons connect a grant to permission and a selected patient. Here a small grant dictionary stands in for completed authorization. A missing token yields 401. A scope lacking permission yields 403. A missing record or another patient’s record yields 404 under the fixture’s rule."] },
        { heading: "Check the target before returning it", paragraphs: ["Use the Resource reference lesson to verify that the subject target exists. This lab also requires final status and a nonempty code, illustrating fixture-level validation alongside FHIR profile. Invalid internal data blocks release and returns 500. A valid authorized read returns 200."] }
      ],
      example: { setup: "Token a is scoped to Patient/p1, token b to Patient/p2, and Observation o1 refers to Patient/p1.", steps: ["Token b fails the subject check and gets 404. Missing credentials give 401. Token a matches the scope and p1, so return o1 and 200.", "Clear `patients` after the successful read. The matching grant and observation still exist, but the missing Patient target now causes 500."], result: "The printed 200 comes from the first authorized read. The final assertion shows that an authorized request can still be blocked when its referenced fixture is broken." },
      lab: { trace: "Follow the grant lookup, scope test, subject comparison, and local validation. The assertions cover missing credentials, forbidden subject, returned ID, and missing target.", debug: "If b gets a result, inspect which full subject reference is compared with `who`.", challenge: "After the final assertion, restore Patient/p1 to `patients`, set `rows[\"o1\"][\"status\"] = \"preliminary\"`, and explain the result of `get(\"a\",\"o1\")`.", extension: "Add a token granting a different scope after the assertions and print the resulting 403 for o1." },
      takeaway: "A permitted read needs both the appropriate grant and a record that satisfies the service’s integrity checks.",
      check: "Why does clearing `patients` change the outcome even though token a still grants the same scope?",
    },
  ],

  [
    {
      goal: "Group already coded fictional encounters under an ICD category and report encounters separately from people.",
      sections: [
        { heading: "Identify the coding edition", paragraphs: ["ICD is the International Classification of Diseases. It groups coded conditions for reporting. Codes and groupings can change by edition. This example uses the World Health Organization’s ICD-10 2019 edition, where J45 is the asthma category."] },
        { heading: "Count the units named in the report", paragraphs: ["Use the supplied table to group J45.0 and J45.9 under J45. Filter to the named edition first. An encounter is one care interaction, so the same person can contribute several encounter rows. Count unique person IDs separately."] },
        { heading: "Check for changes across editions", paragraphs: ["An old category with 100 cases could split into two new categories with 60 and 40. Counting only the first creates a 40% apparent decline even if the overall caseload stayed the same. Document the edition and whether groups remained comparable."] }
      ],
      example: { setup: "Rows for person 1 contain J45.0 and J45.9. Person 2 has J45.9 in the same edition and person 3 has J45.0 from an unknown edition.", steps: ["Keep the first three rows under J45 and set the unknown edition aside. The filtered list of person IDs is [1, 1, 2].", "Count three qualifying encounter rows. Make a set of the IDs and count two people."], result: "The output names the edition and category and reports three encounters for two people. The fourth row needs its coding edition verified before use." },
      lab: { trace: "Read the version filter and category lookup. The assertion checks both row count and unique-person count.", debug: "If the unknown edition is counted, inspect whether the edition filter matches the supplied string exactly.", challenge: "After the assertions, append `(2,\"J45.0\",version)` to `rows` and rerun the filter under a new name. Predict both counts.", extension: "Add a count of rows with unknown editions and report it alongside the accepted counts." },
      takeaway: "Keep the edition and unit of counting attached to a report built from coded encounters.",
      check: "How can the encounter count rise without adding another person to the category?",
    },
    {
      goal: "Traverse a toy clinical concept hierarchy and explain what a broader ancestor can tell you.",
      sections: [
        { heading: "Start with a more specific description", paragraphs: ["SNOMED CT is a clinical terminology for representing concepts such as findings and procedures. Concepts can have more than one broader parent. In the invented example, a left wrist fracture is both a wrist fracture and a left-sided fracture."] },
        { heading: "Walk upward and count each concept once", paragraphs: ["An ancestor is any concept you can reach by repeatedly following parent links. Use a list for pending concepts and a set for ones already discovered. A broad label supports grouping the specific examples under it, while it leaves details such as side and site unresolved."] },
        { heading: "Read the clinical context around a term", paragraphs: ["A note saying \"family history of fracture\" uses the same keyword as a current patient fracture. Before selecting a concept, distinguish the person described, whether the text asserts or denies the finding, and when it applies."] }
      ],
      example: { setup: "The toy graph links left wrist fracture to wrist fracture and left fracture. Both link onward to fracture.", steps: ["Add both direct parents to the pending list. From either parent, discover fracture as a third ancestor.", "When the next parent leads to fracture again, it is already in `seen`. Four parent edges lead to only three unique ancestors."], result: "The output groups the specific concept under three broader concepts. Starting from fracture alone gives no evidence of a particular wrist or side." },
      lab: { trace: "Trace how `todo.pop()` and the `seen` check work. The assertion checks the three ancestors and absence of downward traversal.", debug: "If fracture is counted twice, inspect whether you track visited concepts across branches.", challenge: "After the assertion, call `ancestors(\"wrist fracture\")` and `ancestors(\"fracture\")`. Explain how the start point changes the available ancestors.", extension: "In a copy, add a shared broader parent above fracture and recalculate the number of ancestors before updating the expectation." },
      takeaway: "A clinical hierarchy supports grouping under each applicable parent while preserving the specific source concept.",
      check: "Why can the exercise group a left wrist fracture under two immediate parents?",
    },
    {
      goal: "Match a synthetic laboratory observation to a narrow LOINC rule using the specimen and unit.",
      sections: [
        { heading: "Read the measurement details", paragraphs: ["LOINC gives common identifiers to observations such as laboratory tests. The fixture uses 2345-7 for glucose mass concentration in serum or plasma. A specimen is the material tested. Serum and plasma are components separated from blood under different conditions."] },
        { heading: "Require the fixture’s context before assigning a code", paragraphs: ["Mass concentration expresses how much mass is present per volume. The toy rule expects mg/dL, milligrams per deciliter, from serum or plasma. Keep every supplied value and specimen even when the rule has no code for the result. Week 30’s Observation lesson explains why the quantity’s unit matters."] },
        { heading: "Distinguish the order from reported components", paragraphs: ["A laboratory panel is a group of tests ordered together. One panel can return multiple measured values. Count orders by panel identity and analyze the measurements by their individual observation codes."] }
      ],
      example: { setup: "Four inputs have value 99 mg/dL and specimens serum, plasma, urine, and None.", steps: ["Serum and plasma satisfy both the specimen and unit tests, so assign 2345-7 to each.", "Urine is outside the supported specimen set and None records an unknown specimen. Leave both codes unresolved and retain the original numeric values."], result: "Two rows receive the code. The other two preserve source information for review." },
      lab: { trace: "Read the condition in `map_glucose` and inspect the returned dictionary. The assertions check the count of mapped rows and the unchanged urine value.", debug: "If urine is assigned the code, check whether the condition tested specimen as well as unit.", challenge: "After the assertions, call `map_glucose(\"serum\",\"mmol/L\",5)` and inspect both its code and the preserved source fields.", extension: "Add a review-reason field in a copy and distinguish missing specimen, unsupported specimen, and unsupported unit." },
      takeaway: "A laboratory observation’s code depends on what was measured and the measurement context.",
      check: "Why does the same value in mg/dL leave the urine record unresolved?",
    },
    {
      goal: "Choose a synthetic medication product by normalizing strength and matching its dosage form.",
      sections: [
        { heading: "Identify the product details", paragraphs: ["RxNorm provides normalized names for medications so systems can compare records. An ingredient is the substance in a product. Strength is how much is present, and dosage form describes the physical preparation, such as a tablet or liquid. The DemoX names and product IDs in this lab are invented."] },
        { heading: "Convert units and match the ordered key", paragraphs: ["Convert grams to milligrams by multiplying by 1,000. Python’s `Decimal` reads the supplied strength strings so decimal values can be compared directly here. Compare ingredient name, normalized strength, and form together."] },
        { heading: "Distinguish products from ingredient counts", paragraphs: ["A combined tablet could contain substances A and B. Dispensing it is one product event and represents two ingredient exposures. As with Week 33’s EMR joins, count each type of event at its own level."] }
      ],
      example: { setup: "The catalogue has DemoX tablets of 5 and 10 mg. Try a \"0.005\" g tablet and a \"5\" mg liquid.", steps: ["Convert 0.005 × 1,000 to get 5 mg. Match (DemoX, 5, tablet) to local-1.", "The liquid gives the same strength but its form is liquid. That exact key is missing, so return None."], result: "The two inputs differ in whether the fixture identifies a product. Strength alone leaves the product’s form unspecified." },
      lab: { trace: "Read the unit factors and the tuple passed to `products.get`. The assertions check the gram conversion and absence of a liquid match.", debug: "If both 5 and 10 mg match, check whether the product key kept normalized strength as well as the name and form.", challenge: "After the assertions, call `lookup(\"DemoX\",\"0.010\",\"g\",\"tablet\")` and use the conversion to predict the returned local ID.", extension: "Try the same strength with an unsupported unit string and track which branch returns None." },
      takeaway: "A medication product lookup depends on ingredient, normalized strength, and form.",
      check: "Why does the synthetic list have two candidates when searched by ingredient alone?",
    },
    {
      goal: "Measure how often a mapping table offers a candidate and how often it supports an automatic exact choice.",
      sections: [
        { heading: "List candidates with their relationships", paragraphs: ["Concept mapping connects local terms or codes to a vocabulary used elsewhere. A target can mean the same thing, cover a broader concept, or be one of several plausible choices. Keep the relationship beside the candidate so it can be reviewed."] },
        { heading: "Use a clear rule for automatic selection", paragraphs: ["Coverage is the fraction of source codes with at least one candidate. This lab automatically accepts only a single exact match. Broader, ambiguous, and missing mappings therefore stay visible for review. This is stricter than simply counting how many keys appear in the table."] },
        { heading: "Keep context when a local label is overloaded", paragraphs: ["A label can mean different things across departments. Key it with the department or issuing system, like the namespaced identifier from Week 30’s Patient resource lesson. Otherwise even a familiar candidate can be applied to the wrong source concept."] }
      ],
      example: { setup: "A has one exact candidate, B one broader candidate, C two exact candidates, and D none.", steps: ["Count A, B, and C as covered, giving 3 ÷ 4 = 0.75. Then apply the unique exact match rule.", "Only A passes. B is broader, C has a conflict, and D is missing, so automatic selection is 1 ÷ 4 = 0.25."], result: "Candidate coverage is 75% and automatic mapping is 25%. The gap shows how many covered records still need a decision." },
      lab: { trace: "Read both ratios and the two conditions in `choose`. The assertion checks both rates and explicitly rejects the ambiguous C.", debug: "If C is chosen, check whether the function requires exactly one candidate before reading its relationship.", challenge: "After the assertions, replace the mapping for B with `[(\"2\",\"exact\")]`. Recompute coverage and automatic selection separately.", extension: "For the original records, assign a review reason to B, C, and D and use it to group the remaining work." },
      takeaway: "Report candidate coverage separately from the fraction automatically mapped under your rule.",
      check: "How could coverage increase while the automatic mapping rate stays the same?",
    },
    {
      goal: "Map fictional diagnosis and laboratory records with different namespaces and keep unmatched rows for review.",
      sections: [
        { heading: "Identify the record domain first", paragraphs: ["The ICD and LOINC lessons show that diagnosis codes and laboratory codes describe different things. Both systems in the fixture use local key 7. Require the domain and key together so the reviewed mapping resolves each source record as intended."] },
        { heading: "Carry the source values and mapping version", paragraphs: ["As in Concept mapping, accept a row only when the fixture contains a reviewed target for its pair. Preserve its original value and unit and tag mapped rows with map-v1. Unmatched rows go to review with the source fields intact."] }
      ],
      example: { setup: "The feed has (dx, 7, None), (lab, 7, (92, mg/dL)), and (lab, 8, (3, unknown)).", steps: ["Look up (dx, 7) and record WHO ICD-10 2019 J45.9. Look up (lab, 7) and record LOINC 2345-7 while keeping 92 mg/dL.", "Look up (lab, 8) and find no reviewed pair. Send that original row to review. Count two mapped plus one review, accounting for all three source rows."], result: "The printed values distinguish the two meanings of key 7 and report one row for review. The synthetic map checks only the specified pair." },
      lab: { trace: "Follow the tuple key and the two output lists. The assertions check input accounting and preservation of the laboratory quantity.", debug: "If both key-7 rows get the same code, inspect whether the lookup dropped the domain.", challenge: "In a copy, append `(\"dx\",8,None)` to `source` before the loop, adjust the expected count to four, and check which list receives it.", extension: "After the assertions, print the mapped laboratory row’s domain, original quantity, target pair, and map version as a readable trace." },
      takeaway: "A mapping should preserve where each code came from and account for rows it cannot resolve.",
      check: "What would go wrong if the mapping dictionary used the integer key alone?",
    },
  ],
  [
    {
      goal: "Load a synthetic measurement with its person and optional visit while avoiding a false match to another visit.",
      sections: [
        { heading: "Read the common structure", paragraphs: ["The OMOP Common Data Model is a common structure for organizing healthcare data for analysis. It represents people, visits, and measurements separately. Each measurement belongs to a person and can carry a visit link when the source provides one."] },
        { heading: "Validate the explicit link", paragraphs: ["As in Week 33’s EMR lesson, linking by person alone can pair one measurement with every visit for that person. Use the stated visit ID when present and confirm the visit belongs to the same person. Keep a missing visit as None."] },
        { heading: "Check when events could be observed", paragraphs: ["A cohort is a group selected by stated criteria. An observation period describes the span when a data source could capture someone’s events. An empty table outside that span supplies little evidence about what happened to that person."] }
      ],
      example: { setup: "Person 1 has visits V1 and V2. One measurement names V2 and a second has no visit.", steps: ["For the first, verify that person 1 exists and V2 belongs to person 1. Associate it only with V2.", "For the second, verify the person again and preserve the missing visit. A reference to nonexistent V3 fails the check."], result: "One of two accepted measurements is linked to a visit. Both still belong to person 1." },
      lab: { trace: "Follow `valid(p,v,*rest)` and note that the extra fields are carried by the measurement but unused in the link check. The assertions cover both accepted rows and a missing target.", debug: "If the first measurement appears under both visits, inspect whether the join used only its person field.", challenge: "After the assertions, add `visits[\"V3\"] = 2` and try `valid(1,\"V3\")`. Explain why the presence of the visit is insufficient.", extension: "Add person 2 and two measurements with opposite visit assignments, then check which are accepted." },
      takeaway: "Validate optional links when supplied and preserve the distinction between unknown and confirmed visits.",
      check: "Why is a known person with no visit accepted while a known person paired with a mismatching visit is rejected?",
    },
    {
      goal: "Read selected fields from a synthetic medical image header and calculate its samples per frame.",
      sections: [
        { heading: "Identify metadata in the header", paragraphs: ["DICOM stands for Digital Imaging and Communications in Medicine. It defines how medical images and related information are stored and exchanged. The header contains metadata, facts such as dimensions and modality. Modality names the imaging method, with MR indicating magnetic resonance."] },
        { heading: "Choose which fields to release", paragraphs: ["A tag is a structured identifier for a metadata field. An allowlist names the tags the report should copy. This fixture permits modality and row and column counts. Its patient name and private field are left out. Use the PACS lesson in Week 33 to distinguish a metadata report from the image data itself."] },
        { heading: "Use geometry to order images", paragraphs: ["A frame can include position and orientation information. Alphabetical filenames may put slice 10 before slice 2, and instance numbers can mix series. Establish which series and geometric context the images share before assembling a volume."] }
      ],
      example: { setup: "The header names MR and dimensions of 128 rows by 256 columns. It also contains a name field and a private field.", steps: ["Compare the five tags with the allowlist. Retain three tags and omit two.", "Multiply 128 × 256 = 32,768 spatial samples per frame. Actual file bytes also depend on stored representation, compression, and metadata."], result: "The small report contains modality and dimensions. The sample count describes frame geometry without being a file size estimate." },
      lab: { trace: "Read the tag filter and the dimension multiplication. The assertions check the field count, omitted name tag, and sample count.", debug: "If the name appears, inspect the allowed tag set and whether the filter uses membership in that set.", challenge: "After the assertions, make a copy of `header` with `\"0028,0011\"` set to 128 and rebuild the report. Predict the new samples per frame.", extension: "List which geometric information would be needed to order multiple frames from one series." },
      takeaway: "Keep header fields purposeful and interpret dimensions as a count of samples until the stored representation is known.",
      check: "Why can two files with the same row and column count differ in byte size?",
    },
    {
      goal: "Extract and load valid synthetic measurements while preserving zero and recording rejected IDs.",
      sections: [
        { heading: "Read the value from the feed", paragraphs: ["ETL means extract, transform, and load. Here extraction receives three dictionaries, transformation takes a numeric value from `valueQuantity`, and loading stores the cleaned value under its ID. Week 30’s Observation lesson distinguishes missing from a real zero."] },
        { heading: "Validate values and make repeats safe", paragraphs: ["Check for an integer or float and require it to be finite. Missing, infinite, and nonnumeric inputs go to the rejected list. Using a dictionary key for each ID makes replay of identical input idempotent, meaning the stored result stays the same."] },
        { heading: "Track source updates separately from event time", paragraphs: ["A high-water mark records the last processed update or sequence. A record corrected today may have an earlier clinical time. An incremental pipeline should use a source update clock or change sequence where available so the correction can still enter."] }
      ],
      example: { setup: "Records a, b, and c have values 0, missing, and 5.", steps: ["Keep a and c after the type and finite checks. Add b to the rejected list because its quantity has no value.", "Load the same three IDs again. Assigning to a and c replaces those entries with the same values, leaving two stored rows."], result: "The output contains a: 0, c: 5, and rejected ID b. A truth test such as `if x` would incorrectly drop the valid zero." },
      lab: { trace: "Read the nested `get` for missing fields and the condition before writing the row. The assertions check b’s rejection and the final stored table.", debug: "If a disappears, inspect whether you checked the type and finiteness or accidentally tested truthiness.", challenge: "After the assertions, call `load([{\"id\":\"d\",\"valueQuantity\":{\"value\":True}}])` and verify that d is rejected despite Boolean’s connection to integers in Python.", extension: "After the original output, load a corrected value for c and check that only that keyed entry changes." },
      takeaway: "Validate the meaning of a value before loading it and keep a review path for rejected IDs.",
      check: "Why does a second load preserve two rows even though it processes the same three inputs again?",
    },
    {
      goal: "Explain how a computed mean traces back to the versions of its synthetic source measurements.",
      sections: [
        { heading: "Record where the result came from", paragraphs: ["Provenance documents the origin of data and how it was transformed. The lab records the parent IDs, a digest of the input data, a processing time, and the transformation label mean-v1. A parent identifies a source version used in the calculation."] },
        { heading: "Keep the evidence for a corrected result", paragraphs: ["When one reading is corrected, compute a new result with the corrected parent. Serialize input with sorted keys so the digest is stable under key order, in the spirit of Week 31’s Release artifact lesson. Keep the old result available to explain its original inputs."] },
        { heading: "Version lookup tables too", paragraphs: ["A pipeline using a coding map, such as in Week 35, can change its answer when the map changes even if the Python code stays fixed. Record versions or fingerprints of external inputs as well as code and parameters."] }
      ],
      example: { setup: "The original inputs are a1 = 4 and b1 = 8. The corrected version replaces a1 with a2 = 6.", steps: ["For the original result, compute (4 + 8) ÷ 2 = 6 and record parents a1 and b1.", "For the corrected result, compute (6 + 8) ÷ 2 = 7 and record a2 and b1. The serialized input has changed, so its digest changes too."], result: "Each result has evidence for which input versions produced it. The earlier mean remains explainable after the correction." },
      lab: { trace: "Read `run` and compare `old` with `new`. The assertion checks both means and their different digests.", debug: "If reversing key order changes a digest, inspect whether `dumps` uses `sort_keys=True`.", challenge: "After the assertions, compare `run({\"b1\":8,\"a2\":6},3)` to `new` and identify which metadata can differ while the digest matches.", extension: "Add a mapping version field to an output and explain how you would verify that version later." },
      takeaway: "Keep the source versions and transformation identity with each derived value.",
      check: "How can two runs have the same digest and mean but different processing times?",
    },
    {
      goal: "Measure the number of rule violations and the share of affected rows in a synthetic visit extract.",
      sections: [
        { heading: "Write clear rules for the extract", paragraphs: ["Data quality checks whether records meet the requirements for a specific use. This report expects unique visit IDs and completed visits with end times at or after their start. The policy flags repeat IDs beginning with their second occurrence."] },
        { heading: "Separate findings from affected rows", paragraphs: ["One row may violate several rules. Count every error to see types of issues, then count distinct row positions to see how much of the extract needs attention. Divide by the total number of rows for the affected share."] },
        { heading: "Check whether records fit together", paragraphs: ["A measurement can have a plausible numeric value but link to a visit belonging to another person, as in this week’s OMOP CDM lesson. Report failures supported by structural rules separately from unusual values that need domain review."] }
      ],
      example: { setup: "Four rows contain a from 1 to 2, another a from 3 to None, b from 5 to 4, and c from 7 to 8.", steps: ["The second a is both a later duplicate and missing its end. The b row has a reversed time. That makes three violations.", "The violations belong to two row positions, 1 and 2 with indexing starting at zero. Compute 2 ÷ 4 = 0.5 affected."], result: "Half the rows need attention even though three separate issues were recorded." },
      lab: { trace: "Read the duplicate check and the missing-or-reversed branches. The assertion distinguishes number of errors from affected indices.", debug: "If the affected share is 75%, check whether you divided the number of error entries instead of the number of distinct positions.", challenge: "In a copy, change the repeated a row’s end from None to 4 and revise the expected error count while keeping the affected positions.", extension: "Add a structural check for a measurement whose visit belongs to another person and report its type separately from timing errors." },
      takeaway: "Count violations and affected records separately so each number answers its own question.",
      check: "Why does filling a missing end on the repeated a row remove one violation without reducing the affected share?",
    },
    {
      goal: "Transform each supported single-valued synthetic FHIR Observation into one OMOP-like intermediate measurement row and explain the rejected records.",
      sections: [
        { heading: "Resolve the person and map the quantity", paragraphs: ["Following Week 34’s Resource reference lesson, read a string record ID from `id` and a string patient reference from `subject.reference`, then use the reference to find an internal person ID. The fixture uses `code.text` as a measurement label and `valueQuantity` as a dictionary holding the measured `value` and its string `unit`. The label demo-index with unit U maps to toy-42."] },
        { heading: "Record successes and reasoned failures", paragraphs: ["The mock pipeline accepts only an exact Python `int` or `float` for the value. That check accepts nonfinite floats such as infinity, while the separate ETL lesson also checks finiteness. Each OMOP-like row includes the person, concept, value, unit, source ID, and version label v1, connecting it to Provenance. The errors dictionary records the first failing check for each rejected row."] }
      ],
      example: { setup: "Records a, b, and c all have value 4. The record a refers to Patient/p1 with U, b to missing Patient/p2 with U, and c to Patient/p1 with V.", steps: ["For a, resolve p1 to 101, accept code and unit, and append (101, toy-42, 4, U, a, v1).", "For b, find no person and record \"patient\". For c, resolve p1 but reject V as unsupported and record \"map\". Count one accepted plus two rejected."], result: "The fixture’s yield is 1 ÷ 3. The two reason labels show what needs review before using the extract to select a cohort." },
      lab: { trace: "Trace the person lookup, mapping check, and type check in order. The assertions verify the single fact, both failure labels, and all three records accounted for.", debug: "If b gets a mapping label, inspect whether the person check takes priority when multiple conditions could fail.", challenge: "In a copy, add `people[\"Patient/p2\"] = 102` before the loop and update the expected fact count and error dictionary. Explain why only b’s outcome changes.", extension: "In a fresh copy, before the loop, create `d = obs('d', 'Patient/p1', 'U')`, assign `d['valueQuantity']['value'] = '4'`, and call `feed.append(d)`. Keep the one-fact and input-accounting checks. Add `'d': 'value'` to the assertion for `errors` and explain which check rejects d." },
      takeaway: "A pipeline result includes every accepted row’s source link and every rejected row’s reason.",
      check: "Why would reporting only the one accepted measurement hide two distinct reasons for low yield?",
    },
  ],
  [
    {
      goal: "Compare two estimates of a synthetic measurement mean when some values are missing.",
      sections: [
        { heading: "Group by what you know", paragraphs: ["A stratum is a group defined by recorded information such as age band. Missing at random assumes that within a band the chance of recording a value does not depend on the hidden value. Missing completely at random requires independence from age as well."] },
        { heading: "Give each band its population share", paragraphs: ["A complete-case mean averages the measured people. A stratified mean weights each band's observed mean by its original population share. Revisit Week 36's ETL lesson for the distinction between None and zero. A band with no measurements cannot supply its own mean."] },
        { heading: "Test sensitivity to hidden values", paragraphs: ["Imputation fills in assumed values. Substituting one number for several readings understates their variability. If 20% are missing, lowering their assumed mean by five units lowers the overall mean by one unit."] }
      ],
      example: { setup: "Four younger readings are 1, 2, 2, and 3. Four older cases have one reading of 8 and three missing.", steps: ["Add the five measured readings and divide by five to get 16 ÷ 5 = 3.2.", "Find means of 2 and 8 within the two equally sized bands. Weight each by one-half to get 5."], result: "The adjusted estimate gives the older band its population share and relies on one observed value for that band." },
      lab: { trace: "Follow the None filter and compare the denominator in complete with the denominator in adjusted. The assertion checks 3.2 and 5.", debug: "If a band has no observed mean, report that the group cannot supply an observed mean.", challenge: "After the assertions, compute mean([1,2,2,3,8,4,4,4]), then replace the three fours after 8 with twelves. Compare each result to 5.", extension: "Calculate the missing fraction for each band and explain which group each observed mean is asked to represent." },
      takeaway: "Age weighting restores the target age mix under assumptions about the hidden values.",
      check: "What must the reading of 8 represent for the adjusted estimate to be reasonable?",
    },
    {
      goal: "Estimate an event rate from a registry that samples two groups at different rates.",
      sections: [
        { heading: "Follow the selection process", paragraphs: ["The target population is the group you want to describe. Referral, attendance, and follow-up determine who reaches the analysis. A large registry can estimate its own event rate precisely and still overrepresent people who differ in risk."] },
        { heading: "Scale counts by the chance of inclusion", paragraphs: ["Give each included person weight 1 ÷ their inclusion probability when that probability is known and positive. Use the same weights for events and population counts. A very small probability gives a single record a large influence."] },
        { heading: "A shared entry rule can induce an association", paragraphs: ["Suppose two traits independently occur in half the population and people enter if they have either. Among those without the first trait, every enrollee has the second. Among those with the first, half do. Enrollment is a shared effect of the traits, called a collider."] }
      ],
      example: { setup: "Groups A and B have 80 and 20 eligible people. A contributes 20 cases and two events. B contributes 20 cases and eight events.", steps: ["Compute the crude or unadjusted rate 10 ÷ 40 = 25%. The inclusion probabilities are one-quarter and one.", "Weight A's counts by four and B's by one. Add weighted events 8 + 8 and weighted counts 80 + 20 to get 16%."], result: "The weighted rate estimates the target rate if survivors of selection represent their respective groups." },
      lab: { trace: "Read each tuple as sample count, event count, and inclusion probability. The assertion checks both rates and a weighted count of 100.", debug: "If the fraction exceeds one, check whether the same weights were used for events and counts.", challenge: "In a copy, set A's inclusion probability to .05. The weighted count becomes 420 and the weighted event count 48. Increase A's event count to three and predict the new fraction.", extension: "Compute the effect of one additional event in B under the same weights and compare with one additional event in A." },
      takeaway: "Ask who can enter the registry before generalizing its event rate.",
      check: "Why does sampling the same number from A and B distort their population shares?",
    },
    {
      goal: "Use the same age mix to compare two exposure groups with different baseline risks.",
      sections: [
        { heading: "Identify a shared cause", paragraphs: ["An exposure is a condition being compared. A confounder influences both exposure and outcome. If age influences each, raw exposure rates mix the exposure comparison with differences in age."] },
        { heading: "Hold the age mix fixed", paragraphs: ["Calculate risks for each exposure and age combination. Direct standardization averages the age-specific risks using the same age weights for both arms. A causal interpretation requires appropriate measurement of common causes and evidence for each contributing comparison."] },
        { heading: "Keep the question in view", paragraphs: ["A mediator lies on the path through which exposure affects outcome. If an intervention improves completion by shortening delays, adjusting for delay changes the estimand, the specific effect you want to estimate."] }
      ],
      example: { setup: "Younger cases have 10% risk and older cases 40% in both groups. The exposed arm is 80% older and the other arm is 20% older.", steps: ["The exposed crude rate is .2 × .1 + .8 × .4 = .34. The other crude rate is .8 × .1 + .2 × .4 = .16.", "Apply equal age weights to each. Both standardized rates are .5 × .1 + .5 × .4 = .25."], result: "The raw difference disappears when the comparison uses the same age mix in this fixture." },
      lab: { trace: "Read each row as events and people, younger then older. The assertion checks the crude and standardized rates for both arms.", debug: "If the standardized rates differ, check that the age weights are identical in both arms.", challenge: "In a copy of risks, give the first row weight .7 and the second .3. Verify each standardized rate is about .19, allowing for rounding.", extension: "Remove the older cell in one arm. Describe what additional assumption would be needed to compute its standardized risk." },
      takeaway: "Standardization uses a common population mix and requires evidence for each contributing cell.",
      check: "Why do the two crude rates differ even though the risks match within each age band?",
    },
    {
      goal: "Calculate how rare events affect both detection and reviewer workload.",
      sections: [
        { heading: "Read the alert counts", paragraphs: ["True positives are flagged events. False positives are alerts on non-events. False negatives are missed events and true negatives are correctly unflagged non-events. Recall divides detected events by all events. Precision divides detected events by all alerts."] },
        { heading: "Start with the event fraction", paragraphs: ["Prevalence is the fraction with events. Accuracy can look high when nearly everyone has the same label. Multiply the event fraction by recall for the true-alert share and the non-event fraction by its false-positive rate for the false-alert share."] },
        { heading: "Training prevalence can differ from deployment", paragraphs: ["Balanced training batches expose a model to rare labels. If only class proportions shift and the features within each class behave the same, probability odds can be multiplied by the ratio of deployment to training prior odds. From 50% to 10% prevalence that factor is 1/9."] }
      ],
      example: { setup: "Five of 100 records have events. Compare flagging nobody with catching four events while issuing eight false alerts.", steps: ["Flagging nobody gives 95% accuracy, zero recall, and undefined precision because there are no alerts.", "Flagging 12 gives precision 4 ÷ 12, recall 4 ÷ 5, and accuracy (4 + 87) ÷ 100 = 91%."], result: "The lower accuracy comes with four detections and 12 reviews." },
      lab: { trace: "Follow each denominator in metrics. The assertion checks both rules and represents undefined precision as None.", debug: "If recall and precision swap, trace whether each denominator counts events or alerts.", challenge: "After the assertions, try metrics(80,834,20,9066). This approximates 1% prevalence, 80% recall, and the original false-positive rate of 8 ÷ 95 among 10,000 people.", extension: "Compare the reviews per detection in the probe with three in the original example." },
      takeaway: "For rare outcomes, report detection and alert workload alongside accuracy.",
      check: "How can accuracy fall when the model starts to detect real events?",
    },
    {
      goal: "Detect leakage when encounters from one person enter both training and test data.",
      sections: [
        { heading: "Split people first", paragraphs: ["Training data teaches a model and test data measures its performance on held-out examples. Encounters for one person share familiar traits. For new-person evaluation, group all encounters for an identity before splitting, resolving aliases where the data support that."] },
        { heading: "Match the split to the intended use", paragraphs: ["Forecasting the next visit of returning people can call for time separation. Revisit Week 36's OMOP CDM lesson for the difference between person and visit identifiers. Features observed after prediction time cause leakage even when identities are separated."] },
        { heading: "Fit preprocessing on training only", paragraphs: ["With training values 2 and 4 and a test value of 30, the training mean is 3 and the combined mean 12. Filling a missing training value with 12 imports held-out information even if you have never seen its outcome label."] }
      ],
      example: { setup: "People A, B, C, and D each have visits 1 and 2.", steps: ["Hold out visit 2 and every person still appears via visit 1. Four identities are shared.", "Hold out C and D instead. A and B contribute four training rows and C and D contribute four test rows, with no shared identities."], result: "The row counts are the same but only the second split evaluates people unseen during training." },
      lab: { trace: "Read train & held as the intersection of the identity sets. The assertions check both kinds of split.", debug: "If neither split overlaps, check whether the set members are person IDs or whole person-visit tuples.", challenge: "After the assertions, add visits 3 through 20 for A. Compare the fraction of people held out by the C and D split with the held-out fraction of rows.", extension: "For forecasting a returning person's next visit, describe a date cutoff and what features would already be available at it." },
      takeaway: "Split at the unit you need to generalize to, and fit preprocessing using training data.",
      check: "Why does holding out visit 2 fail to test performance on new people?",
    },
    {
      goal: "Build a person-level cohort summary and explain how dropping missing values changes its event rate.",
      sections: [
        { heading: "Fix the entry encounter", paragraphs: ["Each fictional row gives a person ID, a visit order, an unnamed numeric feature in arbitrary units, and a binary label where 1 means an event. The earliest visit is the index encounter, which fixes the point at which the person enters this cohort."] },
        { heading: "Show denominators before and after filtering", paragraphs: ["Apply this week's Class imbalance and Missing at random lessons by counting people and events both before and after excluding missing features. In line with Patient-level split, hold out E and F before estimating the training feature mean."] },
        { heading: "Recognize what the fixture can establish", paragraphs: ["The fixture contains invented values without site data or dates. Its summaries show which exclusions change the event fraction. Finding the cause of missingness would require further evidence."] }
      ],
      example: { setup: "A–F produce seven rows because A has a later encounter. B and E lack features at index.", steps: ["Keep each person's earliest row. Two of six people have events at index. Dropping missing features leaves one event among four people.", "For the training mean exclude E and F. The available training values are 2, 4, and 6, averaging 4."], result: "The output shows 4 for the training mean and rates of one-third and one-quarter. A's later event stays outside the cohort summary." },
      lab: { trace: "Follow setdefault, which keeps the first value assigned to each key. The assertion checks six people, both event rates, and the training mean.", debug: "If A's later event counts, inspect the sort key and look for an assignment that overwrites an earlier row.", challenge: "In a copy, replace F's feature 8 with 800. Predict which original assertions change and verify your reasoning.", extension: "Add a fictional site table keyed by person, then tally missing features and denominators for each site." },
      takeaway: "One row per person makes the denominators interpretable, and a training-only mean protects future evaluation.",
      check: "Why does dropping B's index row change the numerator as well as the denominator?",
    },
  ],
  [
    {
      goal: "Check whether groups given the same predicted risk experience events at that rate.",
      sections: [
        { heading: "Compare probabilities with outcomes", paragraphs: ["Calibration asks whether forecasts agree with event frequencies at a stated horizon, such as 30 days. Among comparable people forecast at 20%, expect roughly one in five events over that period. Week 37's Class imbalance lesson explains the event-fraction denominator."] },
        { heading: "Plot predicted and observed fractions", paragraphs: ["A reliability diagram places mean prediction on the horizontal axis and observed event fraction on the vertical axis. Below the diagonal means overprediction. Broad bins can hide opposing errors and tiny bins fluctuate."] },
        { heading: "Assess a correction on independent cases", paragraphs: ["One recalibration method transforms log odds, the log of p divided by 1−p, with a slope and intercept. With zero intercept and slope one-half, 0.90 maps to about 0.75. Probabilities of exactly zero and one need special handling."] }
      ],
      example: { setup: "Four cases get 0.1 and four get 0.9. There is one event in the first group and three in the second.", steps: ["Compute observed frequencies 1 ÷ 4 = .25 and 3 ÷ 4 = .75, giving differences of +.15 and −.15 from prediction.", "Replace the two forecasts with .25 and .75. The lower group still ranks below the higher group."], result: "Overall means originally agreed at .50 even though both bins had errors. The replacement fits these eight cases only." },
      lab: { trace: "Follow the score-keyed label lists. The assertions check equal overall means and both original bin summaries.", debug: "If you see just one summary, check that scores remain separate keys before averaging the labels.", challenge: "After the original print, set labels = [1]*4 + [0]*16 + [1]*16 + [0]*4. Compare reliability([.1]*20 + [.9]*20) with reliability([.25]*20 + [.75]*20). Check that each result has two bins of 20, then compare the absolute gaps between forecast and event fraction.", extension: "Draw the original and revised reliability points and label each group's sample size." },
      takeaway: "Calibration describes groups of forecasts, so inspect bins as well as the overall mean.",
      check: "How can an overall mean be right while both score groups are miscalibrated?",
    },
    {
      goal: "Compute AUROC by comparing every event score with every non-event score.",
      sections: [
        { heading: "Read the threshold curve", paragraphs: ["Lowering the cutoff usually flags more people. The ROC curve plots recall against the false-positive rate, the fraction of non-events flagged, across cutoffs. AUROC is its area and measures discrimination, the separation of event and non-event scores."] },
        { heading: "Count wins and ties", paragraphs: ["For each event and non-event pair, count one for a higher event score and half for a tie. Divide by the number of pairs. Any transformation that preserves order and ties preserves AUROC."] },
        { heading: "Connect ranking with workload", paragraphs: ["At 80% recall among 50 events, detect 40. With 950 non-events, a 5% false-positive rate adds about 48 alerts, and a 2% rate adds 19. Similar AUROC can hide these differences at the operating cutoff."] }
      ],
      example: { setup: "Event scores are .8 and .4. Non-event scores are .4 and .2.", steps: ["The .8 wins both comparisons. The event .4 ties one and wins one.", "Divide the three wins plus half a tie by four to get .875. Squaring scores preserves all comparisons here."], result: "The model retains its ranking score after squaring even though .8 becomes .64." },
      lab: { trace: "Read the nested pair comparisons in auc. The assertion checks equal areas before and after squaring.", debug: "If a tie receives a full point, look for a greater-than-or-equal comparison in the win term.", challenge: "After the assertions, call auc([.8,.4],[.4,.2,.8]). Predict the tie and loss counts for the six pairs.", extension: "Use two score lists with the same ordering and count how many cross a fixed numerical cutoff before and after transformation." },
      takeaway: "AUROC summarizes ranking. A deployed threshold has its own sensitivity and review workload.",
      check: "Why can squaring probabilities preserve AUROC and still change the alert count?",
    },
    {
      goal: "Calculate average precision and compare it with the event fraction.",
      sections: [
        { heading: "Walk down the ranking", paragraphs: ["As in Week 37's Class imbalance lesson, precision measures events among alerts and recall measures events found among all events. Select all cases at each score before measuring either quantity, including tied cases together."] },
        { heading: "Weight precision by recall gained", paragraphs: ["Average precision adds the precision at each step multiplied by that step's increase in recall. Other area conventions such as trapezoidal interpolation can differ. The event fraction provides the expected precision of uninformative selection."] },
        { heading: "Consider a different case mix", paragraphs: ["With recall .8 and false-positive rate .1, prevalence .2 gives precision about 67%. At prevalence .02 it is about 14%, even with the same recall. Compare areas using the same label definition and population."] }
      ],
      example: { setup: "Six cases have two events, at ranks one and three.", steps: ["The first event adds .5 recall with precision 1. The second rank adds no recall.", "The third adds .5 recall with precision 2/3. Add .5 × 1 + .5 × 2/3 = 5/6."], result: "The printed average precision .833 exceeds the event fraction .333 on this small fixture." },
      lab: { trace: "Trace the group count, cumulative selected count, and increment added to ap. The assertion checks 5/6 within rounding tolerance.", debug: "If ordering the rows within a tie affects the result, group the scores before adding to ap.", challenge: "In a copy, tie all six scores and change the expected ap to events ÷ number of rows. Explain why recall moves from zero to one in one step.", extension: "Tie the second event with the preceding non-event only and verify whether the score changes for this particular ordering." },
      takeaway: "Average precision describes performance over thresholds in a specific population.",
      check: "Why do thresholds that add only non-events contribute zero directly to average precision?",
    },
    {
      goal: "Measure squared probability error against a reference fixed before evaluation.",
      sections: [
        { heading: "Score a forecast against what happened", paragraphs: ["For an event, subtract its label 1 from its forecast and square the error. For a non-event use label 0. The Brier score averages these losses, with lower scores better. If the true risk is q, forecasting q minimizes expected squared error."] },
        { heading: "Compare like with like", paragraphs: ["Brier skill is one minus the ratio of model loss to a positive reference loss. The reference can be a constant forecast learned from training. A positive skill means the model reduced loss on those cases."] },
        { heading: "Look at grouped frequencies too", paragraphs: ["A rare event can give a tiny score to a constant forecast. At 1% prevalence, a constant 1% forecast has average loss .0099 on a cohort with that prevalence. It gives all groups the same prediction."] }
      ],
      example: { setup: "One of four cases has an event. The reference is .25 for every case.", steps: ["Compute reference loss (.75² + 3 × .25²) ÷ 4 = .1875.", "Forecast .7 for the event and .1 for the rest. Loss (.3² + 3 × .1²) ÷ 4 = .03, giving skill 1 − .03 ÷ .1875 = .84."], result: "The model reduces squared probability error by 84% for these four cases." },
      lab: { trace: "Trace brier's length and probability checks. The assertions verify both losses and the print formats skill as a percentage.", debug: "If you get .12 for the model, check whether you divided the total error by the number of cases.", challenge: "After the assertions, try brier([.1,.7,.1,.1]). Compare the resulting skill to zero.", extension: "Compute brier([.5]*4) and explain why a constant forecast's loss depends on the forecast and cohort." },
      takeaway: "Brier compares probability errors, and a reference shows how much the model improves that error.",
      check: "What does negative skill say about the model and reference on the same cases?",
    },
    {
      goal: "Estimate the fraction still event-free when follow-up ends at different times.",
      sections: [
        { heading: "Record what is known at follow-up end", paragraphs: ["Use a common time origin such as cohort entry. A row with flag 1 records an event at its time. A row with flag 0 is right-censored, meaning observation ended while the person was event-free."] },
        { heading: "Update the risk set at each event", paragraphs: ["The risk set is everyone still under observation and event-free just before that time. Kaplan–Meier multiplies the survival estimate by (people at risk minus events) ÷ people at risk. A censored case leaves future risk sets."] },
        { heading: "Know the horizon and assumptions", paragraphs: ["A person last seen event-free on day 10 has unknown event status on day 30. The method needs suitable independent-censoring assumptions. A competing event that precludes the event of interest changes the incidence question."] }
      ],
      example: { setup: "Four people enter together. Events occur on days 2 and 5. Follow-up ends event-free for the others on days 3 and 6.", steps: ["At day 2 multiply by 3/4. Day 3 leaves two people under follow-up and gives no event step.", "At day 5 multiply by 1/2 to reach 3/8. Day 6 adds no step."], result: "The printed estimates are .75 on day 2 and .375 on day 5, which are conditional on the censoring assumptions." },
      lab: { trace: "Follow n for people still at risk and d for events at that time. The assertion checks the final fraction exactly.", debug: "If day 3 lowers the estimate, check whether the zero flag was counted as an event.", challenge: "In a copy, replace the day-3 censored row with a second event on day 2. Inspect the risk sets and update the expected final fraction to 1/4.", extension: "For a day-4 binary prediction, identify whose day-4 status is unknown." },
      takeaway: "Censoring supplies event-free time and changes later risk sets.",
      check: "Why does the day-3 follow-up end affect the size of the day-5 drop?",
    },
    {
      goal: "Fit a two-level risk table and compare its probability errors across two synthetic sites.",
      sections: [
        { heading: "Learn from the training labels", paragraphs: ["Each training label is 0 or 1 for an invented event over a common implied horizon. L and H are predefined predictor levels. Add one hypothetical event and one hypothetical non-event to each level before dividing events by total, keeping tiny groups away from zero and one."] },
        { heading: "Freeze forecasts for independent examples", paragraphs: ["Each site supplies four labels corresponding to two L and two H cases. Apply Week 38's Calibration and Brier score lessons by comparing each mean forecast with the observed rate and each mean squared loss with a constant .50 forecast."] },
        { heading: "Report what the tiny sites establish", paragraphs: ["There are four test labels per site and no censoring times or individual clinical measurements. The hypothetical counts shrink forecasts toward .5 and make this a demonstration of fit and evaluation."] }
      ],
      example: { setup: "Training has 0 events of 3 low cases and 3 events of 3 high cases.", steps: ["The added counts give (0 + 1) ÷ (3 + 2) = .2 for L and (3 + 1) ÷ (3 + 2) = .8 for H.", "Both sites average .5 predicted. A has one event and B has three, so their observed rates are .25 and .75. Square each forecast minus its label. A gives .04, .04, .64, .04, and B gives .04, .64, .04, .04. Each sum is .76, which divided by four gives .19."], result: "Both Brier losses are .19 versus .25 for the reference, while the site calibration errors point in opposite directions." },
      lab: { trace: "Follow the train-only model and zip of forecasts with labels. The assertions check fitted values, aggregate mean agreement and improvement over the reference at both sites.", debug: "If both sites report the same observed rate, check whether their labels were combined before calculating the means.", challenge: "After the assertions, compute loss([.25,.25,.75,.75], y) for each original site label list y. Treat the new forecast values as a frozen comparison and check how the loss changes from .19.", extension: "Use the AUROC lesson’s pair comparisons to check that both forecast lists give 5/6 at each site even though their Brier losses differ." },
      takeaway: "Keep the test sample independent and report site rates alongside their denominators and losses.",
      check: "Why does the pooled mean hide underprediction at one site and overprediction at the other?",
    },
  ],
  [
    {
      goal: "Slide a small image filter and interpret the response to an edge.",
      sections: [
        { heading: "Turn a patch into one number", paragraphs: ["A convolutional neural network (CNN) applies the same small grid of weights at many positions. Multiply each weight by its matching pixel intensity and sum. Week 36's DICOM lesson explains how rows and columns describe a frame."] },
        { heading: "Count the valid positions", paragraphs: ["Stride is the number of pixels moved between positions. Padding supplies extra border values. At stride one without padding, a two-pixel-wide filter fits two positions across a three-pixel image."] },
        { heading: "Build spatial features", paragraphs: ["Early filters can respond to local changes, while later layers combine them over larger regions. The fixture's hand-written filter illustrates the operation and has no training loop."] }
      ],
      example: { setup: "The 3×3 image repeats [0,1,3] on each row. Both rows of the filter are [−1,1].", steps: ["Over columns 0 and 1, each row contributes 1−0 = 1. Across two rows that gives 2.", "Shift right and each row contributes 3−1 = 2. Across two rows that gives 4. The second vertical position gives the same two responses."], result: "The resulting feature map is [[2,4],[2,4]]. The larger numbers mark the larger horizontal change." },
      lab: { trace: "Follow the output position and within-filter offsets in conv. The assertions check the feature map and zero response on a uniform patch.", debug: "If the map has three rows, check that each selected position leaves room for both filter rows.", challenge: "After the assertions, call conv([[3,1,0]]*3) and predict the response signs before comparing the output.", extension: "Try a 5×5 input, add a stride of two without padding in a copy, and count the fitting positions on each axis." },
      takeaway: "A reusable filter records local patterns at each position where it fits.",
      check: "Why does the edge filter return zero on a uniform patch?",
    },
    {
      goal: "Measure where a pixel-labeling mask succeeds and fails.",
      sections: [
        { heading: "Compare positions one by one", paragraphs: ["Segmentation assigns a label to each pixel in an image. A mask here uses 1 for the object and 0 for background. A threshold provides a baseline by calling all intensities at least 5 foreground."] },
        { heading: "Count types of disagreement", paragraphs: ["Use Week 37's Class imbalance vocabulary at pixel level. True positives are correctly included pixels, false positives are extra pixels, and false negatives are reference pixels missed by the rule."] },
        { heading: "Check object-level behavior", paragraphs: ["A component is a connected foreground region. A model can detect one large region and miss most small regions while still scoring well per pixel. Decide which neighboring positions count as connected before counting objects."] }
      ],
      example: { setup: "The 3×3 image has a four-pixel object with intensities 7, 8, 3, and 9. One background pixel has intensity 6.", steps: ["Threshold at 5. The three bright object pixels are included and the dim one is missed.", "The background pixel of intensity 6 is included. Both masks have four positive pixels, but only three overlap."], result: "Equal mask areas conceal one false positive and one false negative." },
      lab: { trace: "Follow the two zip operations matching row and column positions. The assertion checks the three counts and equal areas.", debug: "If the bright background counts as a true positive, check the order of prediction and reference in each pair.", challenge: "In a copy, lower the threshold to 3 and update the expected counts to (4,1,0). Remove the equal-area condition and explain why it fails.", extension: "Mark another isolated positive pixel in a larger fixture and define whether diagonal neighbors belong to one object." },
      takeaway: "Segmentation evaluates location. The total number of pixels alone cannot show agreement.",
      check: "How can two masks cover the same area with different pixels?",
    },
    {
      goal: "Measure the overlap of two masks and explain the effect of aggregation.",
      sections: [
        { heading: "Count shared pixels", paragraphs: ["Use a common image grid before comparing mask positions. Dice is twice the count of the intersection divided by the sum of both mask sizes. It ranges from zero for disjoint nonempty masks to one for full agreement."] },
        { heading: "State the empty-mask rule", paragraphs: ["The denominator is zero if both masks are empty. This program gives that case Dice 1 and gives one empty versus one nonempty mask Dice 0. State that convention when reporting averages."] },
        { heading: "Choose how examples count", paragraphs: ["A mean of per-case Dice weights every case equally. Pooling intersections and denominators gives large masks more influence. These are different summaries, especially for small objects."] }
      ],
      example: { setup: "The reference contains pixels {1,2,3}, and predicted contains {2,3,4}.", steps: ["The intersection is {2,3}, so it contributes a numerator of 2 × 2 = 4.", "Add the mask sizes 3 + 3 and divide to get 4 ÷ 6 = 2/3."], result: "The score is symmetric and measures overlap without specifying which mask adds pixel 4." },
      lab: { trace: "Follow set intersection a & b and the empty-denominator branch. The assertions check symmetry, overlap, and empty cases.", debug: "If identical nonempty masks return one-half, check for the factor of two.", challenge: "After the assertions, compare a missed one-pixel reference and two identical 100-pixel masks. Calculate the mean per-case Dice and pooled Dice.", extension: "Construct an equal-sized prediction that overlaps the reference in just one pixel and predict its Dice." },
      takeaway: "Dice measures overlap, and the aggregation rule determines how small masks affect the summary.",
      check: "Why does a missed tiny object have less effect on pooled Dice than on a per-case mean?",
    },
    {
      goal: "Convert pixel movement into millimeters and rescale stored pixel values using synthetic metadata.",
      sections: [
        { heading: "Read the pixel spacing", paragraphs: ["Week 36's DICOM lesson introduced medical image headers. This fixture's PixelSpacing lists millimeters between adjacent rows and between adjacent columns, in that order. Multiply row and column offsets by their matching spacings."] },
        { heading: "Convert stored intensities before interpreting them", paragraphs: ["RescaleSlope multiplies the stored number and RescaleIntercept adds an offset. Apply this transform to original values. Display clipping discards information used by the calculation."] },
        { heading: "Keep physical geometry in view", paragraphs: ["Position and orientation tell how planes sit in space. For oblique planes, a separation along the plane normal can differ from a coordinate difference along a single axis."] }
      ],
      example: { setup: "Metadata gives .5 mm row spacing and .8 mm column spacing. Slope is 2 and intercept is −1000.", steps: ["Six rows move 3 mm and five columns move 4 mm. Combine the perpendicular distances to get √(9 + 16) = 5 mm.", "Apply 2 × stored − 1000 to values 0, 500, and 700 to get −1000, 0, and 400 on the fixture's output scale."], result: "Geometry and intensity are different calculations. The synthetic output scale has no declared physical intensity unit." },
      lab: { trace: "Follow hypot for right-triangle distance and the rescaled list. The assertion checks both results separately.", debug: "If the distance is wrong, check the order of spacing and whether each offset is scaled before combining.", challenge: "After the assertions, use hypot(8*row, 0*col) and predict the distance.", extension: "Describe what position and orientation information you would need to compute spacing between two tilted planes." },
      takeaway: "Header metadata lets you interpret stored grid positions and intensities.",
      check: "Why would counting six rows and five columns as equal-sized steps give the wrong geometry here?",
    },
    {
      goal: "Compute a toy Grad-CAM heatmap and describe what it says about a classifier's score.",
      sections: [
        { heading: "Find each channel's influence", paragraphs: ["A feature channel is one map produced inside a CNN. Grad-CAM uses gradients, which measure how small changes affect a selected class score. Average those gradients over the spatial cells to get one weight per channel."] },
        { heading: "Combine channels and keep positive evidence", paragraphs: ["At each cell, multiply channel values by their weights and add. ReLU turns negative sums into zero. The result highlights where selected features contribute positive evidence for that class in this visualization."] },
        { heading: "Read the map in context", paragraphs: ["Changing the class or image can change the explanation. A coarse activation map is not a pixel-level label. Week 39's Segmentation lesson uses separate reference masks for that task."] }
      ],
      example: { setup: "Two channels have maps [0,3] and [2,2]. The score uses their means with weights 2 and −1.", steps: ["Changing one cell changes its channel mean by half as much, so the cell gradients are 1 and −.5.", "The signed sums are 0−1 = −1 and 3−1 = 2. ReLU gives [0,2]."], result: "Only the second cell contributes positive evidence on this toy class map." },
      lab: { trace: "Follow alpha, signed, and heat. The assertions check both before and after removing negative values.", debug: "If the map is [0,4], check whether you divided each class weight by the number of cells.", challenge: "In a copy, reverse both weight signs and update the expected signed values and heat. Explain why the highlight moves.", extension: "Zero the first channel's highlighted cell and compute the original class score before and after using the channel means." },
      takeaway: "Grad-CAM localizes positive evidence for a chosen score in a model's feature space.",
      check: "What happens to the heatmap if both weighted cell sums are negative?",
    },
    {
      goal: "Train a two-feature image baseline and use the held-out mistakes to identify its shortcut.",
      sections: [
        { heading: "Represent each image with two averages", paragraphs: ["The default data are already synthetic (left mean, right mean) feature pairs with binary labels. Values are arbitrary intensity units. When a compatible local archive is provided, the loader expects grayscale unsigned-byte images and one binary label per image. It computes the two means from the pixels."] },
        { heading: "Fit on training data and inspect test errors", paragraphs: ["Use Week 37's Patient-level split principle to keep partitions separate. Compute each class's average pair from training and assign a test pair to the nearer center by squared distance. This simple image baseline uses coarse spatial information, as compared with Week 39's local CNN filter."] },
        { heading: "Interpret the optional archive run", paragraphs: ["The no-file run measures a constructed left-versus-right shortcut. A compatible PneumoniaMNIST archive supplies train and test arrays. The loader checks the array format and dimensions. To judge whether the split holds out people, consult the archive’s documented grouping and sample identities."] }
      ],
      example: { setup: "Training class 0 has (2,0) and (4,0). Class 1 has (0,2) and (0,4).", steps: ["Averaging yields centers (3,0) and (0,3). The first two test cases coincide with their own centers.", "The third pair (0,2) is closer to class 1, but its label is 0. Its original test index is 2."], result: "The baseline makes one mistake in three because the last label disagrees with the pattern it learned." },
      lab: { trace: "Follow centres, predict, and errors. The two-feature check always runs and the exact error-index assertion runs with no archive argument.", debug: "If an archive fails before prediction, inspect the expected NPY keys, unsigned-byte layout, shape, and even image width.", challenge: "In a no-file copy, replace the third test feature pair with (2,0), change the expected error indices to [], and rerun.", extension: "For the optional archive run, pass the path to a local 28×28 PneumoniaMNIST NPZ as the first argument to the saved Python script. Count predicted/actual pairs and inspect mistakes by test index without mixing the archive splits." },
      takeaway: "An error analysis can expose what the chosen features taught an image classifier to rely on.",
      check: "Why does the third original case fail even though its left and right values look familiar?",
    },
  ],
  [
    {
      goal: "Turn image patches into a token count and predict the size of a full attention matrix.",
      sections: [
        { heading: "Split the image into patches", paragraphs: ["A vision transformer divides an image into square tiles and flattens each into an ordered list of pixel values. Each patch becomes one token or model input position. Week 39's CNN lesson also uses local windows, which there serve as filter positions."] },
        { heading: "Connect tokens through attention", paragraphs: ["Full attention compares every query token with every key token. With N tokens there are N × N pairwise scores per attention head. Patch positions often need explicit representation so that rearranged patches can be distinguished."] },
        { heading: "Account for additional tokens", paragraphs: ["A classification token is an extra position that can gather information from patches. If included, it changes the count to (N+1)². The fixture only constructs patch inputs."] }
      ],
      example: { setup: "Use a 32×32 grayscale grid. Compare 8×8 and 4×4 patches with no overlap.", steps: ["8×8 gives 4 patches along each axis, or 16 tokens. Each token has 64 pixel values and each head has 256 scores.", "4×4 gives 8 patches along each axis, or 64 tokens. Each head now has 4,096 scores."], result: "Halving the patch width quadruples the token count and multiplies pair comparisons by 16." },
      lab: { trace: "Follow the row and column start positions and the flattened patch. The assertions check counts and the second large patch's first value.", debug: "If the second patch starts at row 8, check the nesting order of the patch-start loops.", challenge: "After the assertions, run patches(16) and predict its number of tokens, input values per token, and pairwise scores.", extension: "Record each patch's top-left coordinates and describe which pixels might move across a boundary after a one-pixel shift." },
      takeaway: "Patch size determines how much spatial detail each token holds and how many comparisons attention makes.",
      check: "What does a classification token add to the 16-token pair count?",
    },
    {
      goal: "Combine image and text forecasts while handling a missing report explicitly.",
      sections: [
        { heading: "Choose where to combine information", paragraphs: ["A modality is an input type, such as an image or report. Early fusion combines features before prediction, while late fusion combines predictions already made by each branch. This lab averages available predictions."] },
        { heading: "Preserve the meaning of missing", paragraphs: ["As in Week 36's ETL lesson, None means unavailable and zero is a valid value. When a branch is missing, renormalize weights over the remaining branches. If both are missing the fixture returns None."] },
        { heading: "Check timing and calibration", paragraphs: ["A later report can disclose information unavailable at intended prediction time. Compare performance by availability before trusting calibration, the agreement between predicted risk and observed rates from Week 38."] }
      ],
      example: { setup: "An image branch predicts .7 and a text branch .3 for the same event horizon.", steps: ["With both available, average (.7 + .3) ÷ 2 = .5.", "With only image available, divide .7 by one. Using an invented text value of zero would give .35."], result: "The fallback leaves the single available forecast at .7. The fixture does not test how accurate either forecast is." },
      lab: { trace: "Follow the None filter and the 0-to-1 assertion. The outer assertion covers both available, one missing, and both missing.", debug: "If .7 and None produce .35, check whether the divisor still counts both branches.", challenge: "After the assertions, compare fuse(.7,0) and fuse(.7,None), explaining why a real zero stays in the average.", extension: "Design an evaluation table with separate rows for text present, missing, and delayed beyond prediction time." },
      takeaway: "Fusion needs an explicit availability rule before its predictions can be evaluated.",
      check: "Why does a missing report behave differently from a report that gives a forecast of zero?",
    },
    {
      goal: "Evaluate a frozen model at another site using probability error and recall at a fixed cutoff.",
      sections: [
        { heading: "Carry the fitted system to independent data", paragraphs: ["External validation evaluates the same frozen model and preprocessing in a genuinely independent setting. A random split at the development site tests held-out people there, as in Week 37's Patient-level split lesson."] },
        { heading: "Compare the same predictions with local outcomes", paragraphs: ["Calibration-in-the-large here is observed event fraction minus mean predicted probability. A positive value means underprediction overall. Recall counts the fraction of true events captured at the prespecified threshold."] },
        { heading: "Look inside the aggregate", paragraphs: ["Group forecasts into bins to see whether errors cancel. Report sample sizes and relevant context such as case mix and feature availability, because the value of a fixed threshold can change between populations."] }
      ],
      example: { setup: "Each site has four forecasts of .25 and four of .75. A has one low-bin and three high-bin events, while B has two and four.", steps: ["A's observed event fraction matches mean forecast .5. B's observed fraction is .75 and exceeds .5 by .25.", "A .5 cutoff captures A's three high-bin events and B's four. Divide by four and six total events respectively."], result: "The same scores give recall .75 at A and about .67 at B. Site B also shows underprediction." },
      lab: { trace: "Follow the paired labels and risks in summary. The assertion verifies the signed mean gap and recall at each site.", debug: "If B recall is 4/8, check that its denominator counts events only.", challenge: "After the assertions, call summary([1,1,1,1,0,0,0,0]). Compare the mean gap with the recall and ordering.", extension: "For the new site, report the two observed bin fractions and use Week 38's AUROC pair comparison to reason about ranking." },
      takeaway: "External validation asks how a fixed system behaves under a different population and workflow.",
      check: "How can a site show zero average calibration error while its high-risk group contains no events?",
    },
    {
      goal: "Distinguish a shift in population mix from a change in the event rates within groups.",
      sections: [
        { heading: "Separate mix from conditional rates", paragraphs: ["Dataset shift means the data distribution changes between settings. A model can meet the same calibration target within each risk group while the overall event fraction changes because group proportions changed."] },
        { heading: "Average the group rates with the current weights", paragraphs: ["For two strata, multiply low-group risk by low share and high-group risk by the remaining share. Use the frozen predicted risks to calculate the corresponding expected mean prediction."] },
        { heading: "Check changes that mix alone cannot explain", paragraphs: ["If the event rate changes within a stratum, a model using the old conditional rates may become miscalibrated. Use Week 38's Calibration lesson to compare observed and predicted fractions with the group denominators."] }
      ],
      example: { setup: "A model predicts .2 for low and .8 for high. Low share is .75 at A and .25 at B.", steps: ["Stable within-group rates yield .75 × .2 + .25 × .8 = .35 at A and .25 × .2 + .75 × .8 = .65 at B.", "At the same .25 low share, substitute conditional rates .4 and .9. The new event fraction is .775, giving a gap of .125 from .65."], result: "Mix alone accounts for the first change. The third scenario has an additional within-group calibration gap." },
      lab: { trace: "Trace the two terms in average. The assertion checks both stable-rate averages and the third gap.", debug: "If the same group dominates at both sites, verify the high share is 1 minus low share.", challenge: "After the assertions, compare average(.5,fixed) and average(.5,(.4,.9)). Decompose the change from .35 into the new mix and new risks.", extension: "Compare the within-group gaps of the new risks to the average gap when low share is near one." },
      takeaway: "Different populations can have different prevalence even when conditional predictions remain calibrated.",
      check: "Which numbers must change for a higher prevalence to signal an error in this frozen model?",
    },
    {
      goal: "Explain pooled sensitivity, subgroup rates, and the uncertainty attached to a small group.",
      sections: [
        { heading: "Use an event denominator within each group", paragraphs: ["Sensitivity is detected events divided by all events. A group with zero events has no sensitivity estimate. Pooling adds all numerators and denominators, giving groups with more events more influence."] },
        { heading: "Show how much evidence a rate has", paragraphs: ["A Wilson interval gives approximate uncertainty for a proportion from independent observations. With only five events, changing one detection moves the rate by 20 percentage points. Repeated observations from the same person require care with the independence assumption."] },
        { heading: "Choose comparisons for their purpose", paragraphs: ["Recall describes missed events, while calibration describes accuracy of probabilities. As in External validation, preserve each denominator and distinguish an observed group gap from reliable evidence of its size."] }
      ],
      example: { setup: "A detects 45 of 50 events. B detects 2 of 5.", steps: ["Report group sensitivities 90% and 40%. Pool the counts to get 47 ÷ 55 ≈ 85%.", "The approximate Wilson interval for B is 12–77%, wider than A's."], result: "The pooled number sits closer to A because A contributes most events. B's estimate has much more sampling uncertainty." },
      lab: { trace: "Follow wilson's zero-count branch and interval endpoints. The assertions check undefined zero-event sensitivity and the relative widths.", debug: "If the pooled rate is 65%, check that you added the detections and event counts separately before dividing.", challenge: "After the assertions, compare wilson(2,5) with wilson(20,50). Explain why the equal point estimates have different intervals.", extension: "Invent total counts for both groups and report event prevalence alongside sensitivity to distinguish their denominators." },
      takeaway: "An informative subgroup report gives rates, denominators, and uncertainty together.",
      check: "Why can the pooled sensitivity look good while a small group misses most of its events?",
    },
    {
      goal: "Compare frozen image-only and image-text predictions on two independent synthetic sites.",
      sections: [
        { heading: "Tune a fusion rule before testing", paragraphs: ["Each tuple contains a unitless image forecast, a unitless text forecast or None, and a binary event label on a shared implied horizon. Use the validation rows to pick the image weight from five candidates by squared error. The text weight is the remainder."] },
        { heading: "Carry the rule unchanged into each site", paragraphs: ["Apply Multimodal fusion for missing text and Week 38's Brier score to compare probability errors. Site A simulates helpful aligned text. Site B includes text that points opposite to two labels and one absent report."] },
        { heading: "Read the report with its denominators", paragraphs: ["Image-only and fusion score all site rows. Text-only can use just the rows with reports and therefore has a different denominator at B. This fixture supplies precomputed scores, not images or text files."] }
      ],
      example: { setup: "The validation rows select an image weight of .25. Test A has two cases and B three.", steps: ["At A the first fused forecast is .25 × .4 + .75 × .9 = .775 and the second .225. Each squared error is about .051.", "At B the two complete fused forecasts are .35 and .65, each giving .4225 error. The missing-report case uses .8, giving .04. The mean is .295."], result: "Fusion improves loss at A and worsens it at B. The last printed pair at B measures text on only two rows." },
      lab: { trace: "Follow weight, prediction, and loss. The assertions check improvement at A, worsening at B, and the image fallback.", debug: "If B's missing text lowers the fallback forecast, inspect whether the averaging ran before checking for None.", challenge: "After the assertions, swap B's two available text scores while keeping image forecasts and labels fixed. Recompute loss with the frozen weight.", extension: "Compare .25-weighted predictions and image-only predictions on the same two complete B cases before and after the swap." },
      takeaway: "The same fusion rule can help one site and hurt another. Site denominators and report availability matter.",
      check: "Why is the B text-only loss based on a different number of cases from the B fusion loss?",
    },
  ],
  [
    {
      goal: "Evaluate whether a text recognizer finds the exact boundaries of invented clinical mentions.",
      sections: [
        { heading: "Identify spans and types", paragraphs: ["Named entity recognition marks where an entity is mentioned and what kind it is. Python span offsets start at zero and end just after the match. A gold reference is the annotated set used for comparison."] },
        { heading: "Score exact matches", paragraphs: ["A predicted span and type must match the reference tuple. F1 combines precision and recall as 2 × exact matches divided by the total count of predictions and reference mentions."] },
        { heading: "Separate mention from clinical status", paragraphs: ["A sentence can mention a symptom while denying it. Week 35's SNOMED CT lesson introduced keeping assertion and subject context alongside a concept."] }
      ],
      example: { setup: "The invented note is “Dry cough. No fever.” The reference spans are Dry cough and fever.", steps: ["Matching cough finds offsets 4–9, while the reference phrase starts at 0. The fever match at 14–19 is exact.", "One matching entity among two predictions and two references gives F1 = 2 ÷ 4 = .5."], result: "Matching the full Dry cough phrase raises F1 to one. Denied fever still counts as a mention." },
      lab: { trace: "Follow m.span and the intersection with gold. The assertions compare the short and full phrase patterns.", debug: "If cough counts as exact, compare starting offsets and confirm set members include type and both boundaries.", challenge: "After the assertions, call f1(recognize(\"dry cough\")). Predict the effect of leaving fever unmatched.", extension: "Compare exact scoring with a rule that counts overlapping spans, and explain how the original cough result changes." },
      takeaway: "Entity recognition measures where the phrase appears and which type it has.",
      check: "Why does the denied fever phrase count toward recognition recall?",
    },
    {
      goal: "Label finding mentions by assertion and experiencer within individual clauses.",
      sections: [
        { heading: "Locate the scope of each cue", paragraphs: ["A cue is a word or phrase signaling status, such as “no” for absent or “possible” for uncertain. Scope is the part of the sentence that cue governs. This fixture uses boundaries at “but”, periods, or semicolons."] },
        { heading: "Identify whose finding it is", paragraphs: ["The experiencer can be the patient or someone else. The program treats “family history” in a clause as a family cue independently of its status."] },
        { heading: "Check where simple patterns fail", paragraphs: ["“Fever was denied” expresses backward negation, and “cannot exclude” signals uncertainty. The supplied rules do not recognize those forms. Test new cue words and whether each cue governs the intended phrase."] }
      ],
      example: { setup: "Try “No fever or cough, but possible rash.”", steps: ["Split at “but”. “No” makes the fever and cough mentions absent.", "In the second clause, “possible” makes rash uncertain. All three are attributed to the patient."], result: "The output retains three mentions with separate status labels instead of giving the entire sentence one status." },
      lab: { trace: "Follow re.split and the status and person branches. The assertions check the contrast clause and a separate family-history example.", debug: "If rash becomes absent, trace the split and check where status is reset.", challenge: "After the assertions, inspect list(label(\"Fever was denied. Family history of rash\")). Identify the backward cue the toy rule misses.", extension: "Add a backward cue in a copy and test it against a phrase where “denied” refers to something other than the finding." },
      takeaway: "Clinical meaning depends on the phrase's scope, assertion, and experiencer.",
      check: "Why should “family history of rash” stay separate from a current patient rash?",
    },
    {
      goal: "Use clinical text vectors for similarity and identify a polarity distractor.",
      sections: [
        { heading: "Compare vector direction", paragraphs: ["An embedding is a vector representing information about text. Revisit Week 1's Vectors lesson for ordered coordinates. Cosine similarity compares directions after dividing by vector lengths. With query (1,0), only the candidate's first coordinate contributes to the dot product."] },
        { heading: "Read similarity as a retrieval signal", paragraphs: ["Close vectors can encode topical similarity even when one phrase denies a finding. Pair ranking with assertion metadata when the question distinguishes affirmed and absent mentions."] },
        { heading: "Choose suitable evaluation examples", paragraphs: ["Check synonym retrieval and distractors involving negation or experiencer separately. A high average similarity by itself cannot show whether a system answers the intended question."] }
      ],
      example: { setup: "Synthetic vectors are pyrexia (4,3), billing (0,1), and no fever (9,1).", steps: ["Pyrexia has length 5 and similarity 4/5 = .8. Billing has first coordinate zero and similarity zero.", "No fever scores 9 ÷ √82 ≈ .994 and ranks first."], result: "The denial is the closest vector in this fixture, illustrating how similarity can surface the wrong assertion." },
      lab: { trace: "Follow hypot for vector length and the descending sort. The assertions check the synonym score and highest-ranked denial.", debug: "If scoring a zero vector, handle the missing direction. The function raises a ValueError for it.", challenge: "After the assertions, rank only keys other than \"no fever\". Explain which vector now ranks first and why this manual exclusion is limited.", extension: "Add a fictional uncertain mention with vector (8,1) and compare recall at two for affirmed synonyms before and after assertion filtering." },
      takeaway: "A retrieval score needs the clinical context required by the query.",
      check: "Why can an affirmed synonym rank below an explicit denial?",
    },
    {
      goal: "Use section context to link one ambiguous mention to a fictional concept code.",
      sections: [
        { heading: "Generate candidates before selecting", paragraphs: ["Entity linking maps a span to a vocabulary concept. A local alias can have several meanings. Week 35's Concept mapping lesson distinguishes candidate coverage from an automatic exact choice."] },
        { heading: "Use context to resolve ties", paragraphs: ["The fixture awards one point for an alias match and two more for a matching section. When the best scores tie, send the mention to review. Unknown aliases return unmapped."] },
        { heading: "Keep vocabulary decisions reproducible", paragraphs: ["A vocabulary update can change what candidates exist. Keep the version used and report reviewed versus automatically chosen cases separately."] }
      ],
      example: { setup: "The fictional alias PT maps to L1 in a lab section and R2 in rehabilitation.", steps: ["For lab, L1 gets 3 and R2 gets 1. For rehab the scores reverse.", "With section other both receive 1, so review is returned."], result: "Section supplies the decision in the first two cases while the unknown context stays explicit." },
      lab: { trace: "Follow the candidate list and equal-top-score test. The assertions check a section match, tie, and unknown alias.", debug: "If other chooses a code, check whether the sort order is silently deciding between tied candidates.", challenge: "After the assertions, append (\"pt\",\"lab\",\"L3\") to terms. Predict link(\"PT\",\"lab\") and link(\"PT\",\"rehab\").", extension: "Log a fictional vocabulary version and count the changes in auto-link and review rates on the same three section examples." },
      takeaway: "A link depends on candidate meaning and supporting context.",
      check: "Why can the same text produce a unique link in one section and a review in another?",
    },
    {
      goal: "Measure identifier masking and check that an important phrase survives.",
      sections: [
        { heading: "Define the annotated identifiers", paragraphs: ["De-identification removes or transforms identifying material. The toy note lists a fictional name, ID, and date as its gold identifiers. The exercise checks how many of these strings disappear."] },
        { heading: "Mask matched spans without shifting earlier offsets", paragraphs: ["Apply replacements from the end of the text toward the start. Inserting replacement text at a later position leaves earlier coordinates intact. The first regex matches the toy ID syntax and calendar-shaped dates."] },
        { heading: "Measure what remains useful", paragraphs: ["Removing too much can erase context such as “no cough”. Rare locations and identifiers phrased differently can escape narrow patterns. Like Week 36's DICOM metadata filtering example, this small fixture verifies only the stated cases."] }
      ],
      example: { setup: "The note reads “Ada Demo, ID-412, 2031-06-02: no cough.”", steps: ["Mask the ID and date. Two of three gold strings disappear.", "Add the literal name pattern. All three gold strings disappear and “no cough” remains."], result: "The printed text demonstrates masking for this note, with its clinical phrase preserved." },
      lab: { trace: "Follow reversed matches and the checks for each gold string and phrase. The first assertion expects two removals and the second all three.", debug: "If a match cuts into a neighboring phrase, inspect replacement order and the original span boundaries.", challenge: "After the assertions, set note to \"Ada Demo at Demo Point: no cough\". Apply the same expanded pattern and identify the overlooked fictional location.", extension: "Add a fictional location pattern and test both removal and retention of the original cue phrase." },
      takeaway: "Evaluate identifier recall and whether important content survives on suitable fixtures.",
      check: "Why does masking the name, ID, and date say little about missed identifiers in other notes?",
    },
    {
      goal: "Extract fictional finding codes and count only mentions with affirmed status.",
      sections: [
        { heading: "Clean the prefix and parse each clause", paragraphs: ["The toy notes use a leading ID-then-digits, followed by single-mention clauses separated by semicolons. Apply De-identification to the header pattern and Named entity recognition's mention idea to the last word of each clause."] },
        { heading: "Use the cue and concept together", paragraphs: ["Apply Negation detection to the prefix words and Entity linking to the final word. The invented code F1 represents either fever or pyrexia. C2 represents cough. The extractor uses a four-way status including review."] },
        { heading: "Recognize its narrow input grammar", paragraphs: ["There are no offsets, dates, experiencer fields, or measurement units. The simple grammar can handle one known word per clause. Multiword entities or cues outside the dictionary require a broader policy."] }
      ],
      example: { setup: "The note is “ID-17: no fever; possible pyrexia; cough”.", steps: ["Strip the leading ID. Match fever and pyrexia to F1 and give their clauses absent and uncertain statuses respectively.", "Match cough to C2 and use affirmed because no cue precedes it."], result: "The three extracted pairs contain one affirmed finding, despite two other mentions." },
      lab: { trace: "Follow the header regex, last-word lookup, and joined cue. The assertions check the affirmed code and the review status returned for the exact input “cannot exclude fever”.", debug: "If possible pyrexia is affirmed, inspect all cue words before the last token.", challenge: "After the assertions, try list(extract(\"ID-23: fever; no cough; possible pyrexia\")). Explain how the affirmed code changes.", extension: "Propose a reference tuple with start and end offsets and show why a stripped prefix matters to the coordinates." },
      takeaway: "An extracted concept and the status of its mention answer separate questions.",
      check: "Why does counting every F1 output as a present symptom overstate the findings?",
    },
  ],
  [
    {
      goal: "Filter synthetic abstracts by the kind of question and the evidence needed to answer it.",
      sections: [
        { heading: "Match the design to the question", paragraphs: ["Diagnostic accuracy asks how a test compares with a reference for true status. Treatment effect asks whether an intervention changes outcomes. Evidence design should fit the question before records are ranked."] },
        { heading: "Check population and methods", paragraphs: ["Use direct evidence from the intended population and the required method. A reference standard is how a study decides the comparison status. A popular source may address a different question."] },
        { heading: "Review the strength of eligible studies", paragraphs: ["After filtering, consider bias, uncertainty, and applicability. An eligible study can still have weak evidence or a population that differs from the intended setting."] }
      ],
      example: { setup: "Five toy abstracts include accuracy, treatment effect, and prognosis records. The task asks for adult diagnostic accuracy with a reference.", steps: ["A is an intervention abstract and E is prognosis. Remove them before ranking.", "Among the remaining accuracy studies, C covers children and D lacks the reference. Retain B."], result: "The eligible fraction is one in five. Citation count would have ranked A first." },
      lab: { trace: "Read the question, population, and reference predicates in hits. The assertion checks B and contrasts the top citation count.", debug: "If D appears, inspect whether the Boolean reference field stayed in the filter.", challenge: "After the assertions, add (\"F\",\"accuracy\",\"adult\",True,10) and recompute hits and the eligible fraction.", extension: "Describe a possible source of bias that would make you prefer B or F after seeing their detailed methods." },
      takeaway: "A source first needs to answer the question for the intended population.",
      check: "Why does the most cited study fail the fixture's eligibility check?",
    },
    {
      goal: "Select a fictional policy edition by site, date, and uniqueness.",
      sections: [
        { heading: "Use the date the question asks about", paragraphs: ["An effective interval defines when an edition applies. The fixture includes the start date and excludes the end date, so successive editions can share a boundary without creating overlap."] },
        { heading: "Require the correct site and unique match", paragraphs: ["Filter by both site and date. Return one version only when exactly one edition applies. Use review when there is a gap or more than one match. Week 36's Provenance lesson describes why retaining the version matters."] },
        { heading: "Distinguish several clocks", paragraphs: ["Publication, ingestion, application, and withdrawal can occur on different days. A historical reconstruction may ask what the system knew then or which policy is now known to have applied then."] }
      ],
      example: { setup: "Site A's edition 1 ends July 1, 2030, and edition 2 begins that day.", steps: ["June 30 is still in edition 1's interval. July 1 is excluded from it and included in edition 2.", "Add edition 3 covering June through August. July 1 now finds two matches."], result: "The overlap produces a review result because there are two eligible editions." },
      lab: { trace: "Follow a <= d < b and the length check. The assertions verify both boundary dates and the overlap.", debug: "If July 1 matches edition 1, check the strict inequality at its end date.", challenge: "After the assertions, call select(\"B\",\"2030-07-01\") and select(\"A\",\"2031-01-01\"). Explain each gap.", extension: "Sketch separate fields for effective and ingestion dates, then name the date each historical question needs." },
      takeaway: "Version and effective interval make a cited policy decision reproducible.",
      check: "Why does the shared July 1 boundary match one edition before the additional edition arrives?",
    },
    {
      goal: "Classify whether a toy policy supports, contradicts, or cannot resolve a claim.",
      sections: [
        { heading: "Compare meaning within the stated scope", paragraphs: ["Citation verification asks whether the actual source supports a proposition. The lab uses a Boolean toy policy for each unit. A real excerpt can also have exceptions, conditions, and version limits."] },
        { heading: "Keep unknowns separate", paragraphs: ["Evidence can support a proposition, explicitly contradict it, or be insufficient. The fixture returns insufficient when a unit is outside the source's scope."] },
        { heading: "Check each proposition", paragraphs: ["An answer may join several claims under one citation. Test each claim and preserve qualifiers, as Week 41's Negation detection lesson preserves assertion for individual mentions."] }
      ],
      example: { setup: "An invented policy says A accepts a digital form and B does not. Ten claims include records about these two and three other units.", steps: ["Match A accepting and B declining twice each to get four supported claims.", "Three claims deny A accepts and are contradicted. For C, D, and E the source has no rule."], result: "The counts are four support, three contradiction, and three insufficient. Missing evidence has its own category." },
      lab: { trace: "Follow the unit membership test before comparing Boolean values. The assertion checks all three totals.", debug: "If unknown units count as contradicted, inspect whether a default False erased the unknown case.", challenge: "After the assertions, set source[\"C\"] = False and recompute the Counter. Explain which claim changed and which category replaced it.", extension: "Write a two-part claim with a date qualifier and name the evidence needed to verify each part." },
      takeaway: "A citation must establish the specific proposition and its scope.",
      check: "Why would treating the unknown C policy as a denial miscount the results?",
    },
    {
      goal: "Choose a score cutoff and report its coverage and error rate among answered cases.",
      sections: [
        { heading: "Separate answering from correctness", paragraphs: ["Abstention means deferring when the evidence is insufficient. Coverage divides answered cases by all requests. Selective risk divides wrong answered cases by answered cases."] },
        { heading: "Read the threshold as a tradeoff", paragraphs: ["A stricter threshold can reduce coverage while changing the composition of answered cases. If none are answered, the conditional error rate is undefined. Score order needs verification because confident errors can remain."] },
        { heading: "Test the trigger for deferral", paragraphs: ["A threshold is one signal. Compare it with direct checks of citation support, scope, and applicability from this week's Citation verification and Guideline versioning lessons."] }
      ],
      example: { setup: "Scores are .95, .82, .77, and .41. Only the first two answers are correct.", steps: ["At threshold .75, answer three of four requests with one error among three answers.", "At .80, answer two of four with zero observed errors. At 1, answer none."], result: "The smaller answered group gives .50 coverage and zero observed risk at .80 on this fixture." },
      lab: { trace: "Follow len(answers) in both denominators. The assertions test two threshold points and the no-answer convention.", debug: "If threshold 1 looks perfectly accurate, check where the function returns None for unavailable risk.", challenge: "After the assertions, append (.97,False) and compare evaluate(.75) with evaluate(.8). Explain why an error remains.", extension: "Propose a verification flag for every answered row and report how requiring it changes coverage." },
      takeaway: "Report how often the system answers together with how often its answers are wrong.",
      check: "Why is zero coverage insufficient evidence of safe answers?",
    },
    {
      goal: "Use typed graph relationships to count co-mentions in reports.",
      sections: [
        { heading: "Read what each edge means", paragraphs: ["A knowledge graph has nodes such as findings and reports and typed links between them. The edge tuple stores a finding, the relation, a report ID, and its page. The same two types of node can be linked for different reasons."] },
        { heading: "Filter by relation before intersecting sets", paragraphs: ["Use only mentioned links for a positive co-mention count. Build a set of distinct reports for each finding and intersect the two sets. Sets avoid counting one report multiple times."] },
        { heading: "Bring the supporting records back", paragraphs: ["Record page references and any applicable document status. Shared reports show that terms appear in the same source, while establishing a relationship between the findings requires evidence from the text."] }
      ],
      example: { setup: "F1 is mentioned in R1 and R2. F2 is mentioned in R1. F3 is explicitly excluded in R1.", steps: ["The mention sets for F1 and F2 intersect at R1 only.", "Divide one shared report by F1's two reports to get .5. F3's exclusion does not qualify as a mention edge."], result: "The fraction describes how often reports mentioning F1 also mention F2 in this fixture." },
      lab: { trace: "Follow reports' predicate comparison and set intersection. The assertions check the shared set and absence of positive F3 mentions.", debug: "If F3 appears, check the mentioned predicate instead of counting every edge connected to the report.", challenge: "After the assertions, append (\"F2\",\"mentioned\",\"R2\",\"p2\") and recompute both. Predict the new fraction.", extension: "For each shared report, return the two corresponding page references and describe why they may differ." },
      takeaway: "Typed relationships and supporting references make a graph count interpretable.",
      check: "Why can F3 share a neighboring report without being counted as a positive co-mention?",
    },
    {
      goal: "Return a verbatim quotation only when the synthetic retrieval rule identifies one applicable source.",
      sections: [
        { heading: "Identify the request and applicable record", paragraphs: ["Each query uses an invented intent string and a calendar year. Document IDs point to short fictional policy passages. The edge table links intent and year to a document, applying this week's Guideline versioning and Knowledge graph ideas in miniature."] },
        { heading: "Check uniqueness, availability, and quotation", paragraphs: ["The program quotes the stored passage only if exactly one matching edge names a document with content. Otherwise it says Review required. Citation verification motivates retaining the ID and exact text, which lets a reader verify the quotation directly."] },
        { heading: "Interpret limited coverage", paragraphs: ["There are no sites, date intervals, or evidence rank scores. With these synthetic rules, forms in 2030 is answerable, transport is unsupported, and two candidate forms records force abstention even if two sources might agree in a broader system."] }
      ],
      example: { setup: "The documents A1 and A2 describe paper mail in 2029 and portal upload in 2030 respectively.", steps: ["Query forms for 2030. A2 is the only matching ID, so return its exact text and reference.", "Query transport for 2030 to get review. Add a second 2030 forms edge and run forms again to see review from ambiguity."], result: "One of the first two queries has an applicable answer. The printed value was captured before the ambiguity was introduced." },
      lab: { trace: "Follow hits and the document-content check. The assertions check that the response contains A2’s passage and that unsupported and ambiguous requests return Review required. Compare the entire printed line with the expected output to verify the document ID, year, quotation marks, and absence of added text.", debug: "If printed output still shows A2 after the edge append, inspect which variable was saved before the append.", challenge: "After the assertions, call answer(\"forms\",2029) and answer(\"forms\",2031). Explain the exact-year match and gap.", extension: "Build a tiny table with one duplicate source and one empty source and label the distinct reasons for review." },
      takeaway: "Describe what supports the quoted answer and why each deferred query was outside the toy rule.",
      check: "Why does the stored result still print a quotation after a new query would return review?",
    },
  ],
  [
    {
      goal: "Calculate word error rate and explain why the same score can hide different consequences.",
      sections: [
        { heading: "Compare with a checked transcript", paragraphs: ["Speech-to-text produces words from audio. The reference is a checked transcript, and the hypothesis is the system's transcript. Word error rate divides the minimum number of insertions, deletions, and substitutions by the reference word count."] },
        { heading: "Find the fewest edits", paragraphs: ["The lab builds one row of edit costs at a time. Each cell compares prefixes of the reference and hypothesis using the cheapest final edit. An unchanged word adds zero to the substitution option."] },
        { heading: "Review important errors individually", paragraphs: ["Week 41's Negation detection lesson shows why removing “no” changes the meaning. A filler insertion can cost the same single edit. Review clinically meaningful words and timestamps independently of the aggregate."] }
      ],
      example: { setup: "The reference is “I have no cough,” four words.", steps: ["“I have cough” needs one deletion to derive it from the reference, giving 1 ÷ 4.", "“I have no cough today” has one insertion and the same score."], result: "Both score .25. Only the first changes whether the cough is denied." },
      lab: { trace: "Trace row and new and the final division. The assertions cover an exact match, deletion, and insertion.", debug: "If the inserted-word version scores .20, check that the denominator is the reference length.", challenge: "After the assertions, compare wer(r,\"I had cough\") with the one-deletion example. Locate both edits.", extension: "Write a fictional utterance containing a unit and a number. Compare a unit substitution with an innocuous insertion." },
      takeaway: "Word error rate counts edits. Meaningful changes still require individual review.",
      check: "Why do removing “no” and adding “today” yield the same score?",
    },
    {
      goal: "Map anonymous speaker labels to reference speakers and count confused time.",
      sections: [
        { heading: "Separate who spoke from what was said", paragraphs: ["Diarization marks when different voices speak. A system can use any labels, such as X and Y, for speakers. Evaluate whether speaker assignments agree after mapping names."] },
        { heading: "Score time after label matching", paragraphs: ["This lab divides time into equal one-second bins and tries both one-to-one mappings. Count mismatched bins under the better mapping and divide by all five bins."] },
        { heading: "Handle more realistic recordings explicitly", paragraphs: ["Silence, missed speech, overlap, and uncertainty around turn boundaries require additional conventions. Renaming speakers cannot repair attribution when the underlying turn boundary is wrong."] }
      ],
      example: { setup: "The five reference bins are AAABB and the prediction is XXYYY.", steps: ["Mapping X→A and Y→B gives AABBB, wrong in the third bin only.", "The reverse mapping gives BBAAA, wrong in four bins. Use the smaller error, 1 ÷ 5."], result: "The reported .2 means one second attributed to the wrong speaker in this fixture." },
      lab: { trace: "Follow permutations and min(costs). The assertions compare a boundary error with a perfect segmentation under renamed labels.", debug: "If the perfect renamed case seems wrong, inspect whether the best label mapping is tried.", challenge: "After the assertions, try error(\"XXXXX\"). Predict the better mapping and the number of confused seconds.", extension: "Design a one-second bin with both speakers talking and describe why it cannot be encoded with a single letter here." },
      takeaway: "Diarization concerns the timing and attribution of speech across consistent speaker identities.",
      check: "Why can prediction labels YYYXX score perfectly against AAABB?",
    },
    {
      goal: "Place sourced statements into a SOAP draft and show when a section lacks evidence.",
      sections: [
        { heading: "Read the four sections", paragraphs: ["Subjective records what the person reports. Objective records observations or measurements. Assessment records professional interpretation. Plan records intended next actions. Each example turn has an ID for tracing."] },
        { heading: "Leave unsupported sections empty", paragraphs: ["Use only turns that support a section. Week 42's Citation verification lesson shows why an available statement may not support a different claim. Keep source wording and IDs for review."] },
        { heading: "Interpret section coverage cautiously", paragraphs: ["The toy coverage counts occupied sections. It provides no guarantee that a section is accurate, sufficiently detailed, or ready to be approved."] }
      ],
      example: { setup: "The fictional turns are “I feel tired,” “Form received,” and “Review paperwork tomorrow.”", steps: ["Put turn 1 in S and turn 2 in O. No turn supports an assessment, so A stays empty.", "Put turn 3 in P and count three filled sections out of four."], result: "The draft has 75% section coverage, with every included statement traceable by turn ID." },
      lab: { trace: "Follow the predefined section-turn pairs. The assertions check the empty assessment and identity of copied text.", debug: "If A contains an interpretation, check which turn actually supports it.", challenge: "After the assertions, append (3,turns[3]) to draft[\"A\"]. Explain why simple source equality would still pass even though the section choice is wrong.", extension: "Add a fictional correction and record which original turn the correction supersedes." },
      takeaway: "A structured draft gives each statement a place and a trace back to evidence.",
      check: "Why could 100% section coverage represent a worse draft than 75% here?",
    },
    {
      goal: "Check that reviewer approval applies to the current draft version.",
      sections: [
        { heading: "Identify the artifact being reviewed", paragraphs: ["An approval names a particular revision of the draft. Preserve the content associated with that version. Week 36's Provenance lesson shows why a corrected result needs its own evidence trail."] },
        { heading: "Use a review gate before export", paragraphs: ["This toy function accepts only a reviewer and only for the latest version. Export requires a stored approval whose text matches the current draft. Changing text creates a new revision."] },
        { heading: "Represent other decisions explicitly", paragraphs: ["A fuller workflow could record rejection, escalation, and reviewer identity. This fixture uses a role string and an in-memory history, which demonstrate the matching rule without proving identity."] }
      ],
      example: { setup: "Draft A is version 1. Draft B will become version 2.", steps: ["Approve version 1 through the reviewer role. Append Draft B and check that the old approval no longer matches.", "A writer cannot approve version 2. A reviewer can, restoring exportability for that version."], result: "The printed approvals contain both revision numbers, and only the current one authorizes the final export." },
      lab: { trace: "Check the order of version and role conditions and the assertions after the edit.", debug: "If version 2 can export without review, check whether export checks one particular approval or any approval.", challenge: "After the assertions, append \"Draft C\" and try exportable() and approve(2,\"reviewer\").", extension: "Add a source revision to each approval and explain how a source correction should affect release." },
      takeaway: "Approval follows the reviewed revision and the required role.",
      check: "Why does the version 1 approval remain in history even after losing its ability to release the draft?",
    },
    {
      goal: "Extract a typed date and recover its evidence from source offsets.",
      sections: [
        { heading: "Find the intended field", paragraphs: ["Structured extraction turns text into typed values. Match dates only after the Visit label. As in Week 41's Named entity recognition lesson, the span stores zero-based start and exclusive end offsets."] },
        { heading: "Validate the captured value", paragraphs: ["Text matching a calendar shape can contain an impossible day. Convert it to a Python date and treat a ValueError as failure. Require a single matching field so ambiguity stays visible."] },
        { heading: "Preserve evidence for review", paragraphs: ["Return the parsed value with its source slice. A reviewer can compare the original text, labels, and qualifiers with the normalized value."] }
      ],
      example: { setup: "The string contains “Next: 2032-07-01. Visit: 2032-06-03”.", steps: ["Match the Visit label and capture its date only, spanning indices 25 to 35.", "Parse it as a date and check the original slice equals the ISO representation. February 31 passes the pattern but fails parsing."], result: "The result is June 3, 2032, with offsets showing exactly which value supplied it." },
      lab: { trace: "Follow the single-match check, date parser, and m.span(1). The assertions cover an exact source slice and an invalid date.", debug: "If Next is returned, check that the pattern anchors on the Visit label.", challenge: "After the assertions, call extract(\"Visit: 2032-06-03. Visit: 2032-06-04\"). Explain why no field is returned.", extension: "Design a typed quantity with unit and offsets and explain why the number alone is incomplete." },
      takeaway: "A typed result with provenance can be validated both structurally and against its source text.",
      check: "Why does February 31 fail after it has already matched the date pattern?",
    },
    {
      goal: "Build an unsigned SOAP draft from two verified fictional transcript segments.",
      sections: [
        { heading: "Check the supplied words and attribution", paragraphs: ["The fixture simulates consultation audio with two time intervals in seconds, a speaker role, a target SOAP section, and manually supplied reference words. There is no sound file. The exact-word gate exercises Speech-to-text and the role metadata illustrates Diarization."] },
        { heading: "Keep source context with the draft", paragraphs: ["Use the SOAP note lesson's sections and retain start, end, role, and text. The builder leaves unsupported sections empty. Clinician verification is a separate release step and the state field remains draft."] },
        { heading: "Read the limit of this check", paragraphs: ["Exact equality catches missing “no” here. A correct transcript can still name the wrong speaker or be placed in the wrong section. The toy hold returns None without identifying the failed segment."] }
      ],
      example: { setup: "The patient's segment covers seconds 0–5 and the clinician's covers seconds 5–8.", steps: ["With “I have cough” supplied instead of “I have no cough,” the first comparison fails and build returns None.", "Pass both original references. The patient supplies S and the clinician supplies P. O and A stay empty."], result: "The result is an unsigned draft with two source intervals and no assessment." },
      lab: { trace: "Follow zip over segments, words, and reference. The assertions check the negation failure and draft state with empty assessment.", debug: "If shortened words enter the draft, check that the equality test runs before appending.", challenge: "After the assertions, pass reference[:1] to build and explain the length check.", extension: "Draft a fictional speaker correction record with the old and new roles and the exact seconds affected." },
      takeaway: "Trace every drafted statement before passing it to version-specific human review.",
      check: "Why does a verified transcript still produce a draft instead of an approved note?",
    },
  ],
  [
    {
      goal: "Trace a referral through permitted role-specific transitions.",
      sections: [
        { heading: "Name the current state", paragraphs: ["A referral requests attention from another service. A state machine permits certain changes according to the current state, event, and actor. Recall Week 43's Clinician verification gate before export."] },
        { heading: "Require ordered acknowledgements", paragraphs: ["Approval permits sending. A service accepts the sent referral before closing it. Unexpected actions leave the state unchanged in the exercise."] },
        { heading: "Plan for exceptions", paragraphs: ["Cancellation, late acceptance, and retry can occur in a real workflow. Store the identities of actions and make exception handling explicit instead of inferring success from a repeated attempt."] }
      ],
      example: { setup: "Start a fictional referral in draft and try sending it.", steps: ["The worker's send leaves draft unchanged. A reviewer can approve it, then the worker can send it.", "A repeated send and premature close leave sent unchanged. Service acceptance then enables closure."], result: "Only the four authorized transitions yield closed." },
      lab: { trace: "Follow the three-part key passed to rules.get. The assertions check an invalid send, a duplicate, and premature close.", debug: "If sending works from draft, inspect whether the lookup includes current state.", challenge: "After the assertions, call step(\"sent\",\"accept\",\"worker\") and predict the unchanged result.", extension: "Add cancelled in a model of the workflow and specify what a later acceptance should record." },
      takeaway: "A referral advances only when the event, actor, and current state match a rule.",
      check: "Why does a duplicate send leave the referral in the same state?",
    },
    {
      goal: "Check whether a fictional payer packet includes each required evidence type.",
      sections: [
        { heading: "Look up the applicable rule", paragraphs: ["Prior authorization is a request for payer approval for a service. The exercise uses mock policy keys consisting of payer and version, as in Week 42's Guideline versioning lesson."] },
        { heading: "Compare required and supplied sets", paragraphs: ["Completeness here means every required document type appears. A duplicate contributes no additional type. If the policy key is unknown, send it for policy review before judging completeness."] },
        { heading: "Track submissions separately from decisions", paragraphs: ["“Ready for review” describes the packet. A response belongs to a particular submission and should remain linked if an updated packet supersedes it."] }
      ],
      example: { setup: "Policy A v2 asks for request, report, and signature. Three files contain two reports and a request.", steps: ["Convert the files to a set with just report and request. Subtract them from the three required types.", "Report signature as missing. Adding it makes the packet ready for review."], result: "Three files without a signature leave one of the three evidence types absent." },
      lab: { trace: "Follow the policy lookup and set difference. The assertions check the missing type and unknown version.", debug: "If the packet passes just because its list has length three, inspect whether you compared unique types.", challenge: "After the assertions, try check((\"A\",\"v2\"),[\"request\",\"signature\",\"signature\"]). Predict the missing type.", extension: "Assign each mock submission a version and describe where an acknowledgment for an earlier packet should go." },
      takeaway: "A complete packet covers specific evidence requirements under a known version.",
      check: "Why is “ready for review” the output even after all three document types are present?",
    },
    {
      goal: "Find a time interval during which all required scheduling resources are free.",
      sections: [
        { heading: "Describe the resources and time interval", paragraphs: ["A slot needs all named resources such as a room and staff member. Times are minutes since midnight. Each interval includes its start and excludes its end, as in Week 42's Guideline versioning boundaries."] },
        { heading: "Check both time and resource overlap", paragraphs: ["Two intervals overlap if the later start is earlier than the earlier end. A conflict also requires at least one common resource. The exercise rejects empty resource sets and nonpositive durations."] },
        { heading: "Model operational constraints explicitly", paragraphs: ["Cleaning time or lunch closures can be added as busy periods. Different resources may need different buffers."] }
      ],
      example: { setup: "Room A and S1 are booked from minute 540 to 570, or 9:00 to 9:30.", steps: ["Room B with S1 from 560 to 590 shares staff and overlaps in time, so is blocked.", "Room A and S1 at 570 can start immediately. Testing every 15 minutes through 600 finds 570, 585, and 600."], result: "A free room cannot compensate for a shared staff conflict." },
      lab: { trace: "Follow resources & r and the strict time comparison. The assertions test resource changes and the shared boundary.", debug: "If 570 conflicts, check whether equality counted as overlap.", challenge: "After the assertions, add busy.append((570,580,{\"A\"})) and recompute the feasible starts from the printed range.", extension: "Add a separate lunch period for S1 and see how it affects both rooms." },
      takeaway: "A valid slot satisfies every resource constraint during the whole interval.",
      check: "Why can two intervals touch at minute 570 without double-booking?",
    },
    {
      goal: "Check a fictional plan's coverage date and listed service separately.",
      sections: [
        { heading: "Find the applicable plan record", paragraphs: ["The exercise uses a mock member ID, plan code, and start and end dates written year-month-day. The lookup starts with member identity. Missing records are sent for plan identification."] },
        { heading: "Evaluate dates and service in order", paragraphs: ["The plan covers its start date through the day before its end date. After checking dates, look for the requested service in the plan's toy list."] },
        { heading: "Explain the scope of the result", paragraphs: ["“Listed” says the simplified plan record lists the service on that date. Other conditions, limits, and actual payment decisions are outside the fixture."] }
      ],
      example: { setup: "Member M1 has plan P through March 31, 2031. The end date is April 1, exclusive.", steps: ["For March 31, visit is present in the benefits set and returns listed.", "April 1 fails the date test. A service other on March 31 passes the date but fails the service lookup."], result: "The program distinguishes date review from benefit review and missing plan identity." },
      lab: { trace: "Follow verify's early returns. The assertions check consecutive dates around the coverage boundary.", debug: "If April 1 passes, check that the interval uses a strict end comparison.", challenge: "After the assertions, try verify(\"M2\",\"2031-03-31\",\"visit\") and identify the first branch.", extension: "Sketch two overlapping enrollments and note why an explicit ambiguity result would be needed." },
      takeaway: "An eligibility result needs matching identity, a valid date range, and applicable benefit evidence.",
      check: "Why is an unlisted service sent to a different queue from an expired plan?",
    },
    {
      goal: "Check sequence continuity and approval order in a mock audit history.",
      sections: [
        { heading: "Track sequence and actor", paragraphs: ["An audit trail records which actor did what, in a recoverable order. Each fixture row stores sequence number, actor, and outcome. Week 36's Provenance lesson explains why preserving origin aids later review."] },
        { heading: "Check a workflow invariant", paragraphs: ["An invariant is a condition that must hold throughout the workflow. Here, row sequence numbers must be consecutive starting at 1, and each sent row must follow an approved row recorded by a human. The validator uses the approval flag alongside the sequence number."] },
        { heading: "Keep separate attempts traceable", paragraphs: ["A retry can repeat an event or be a distinct new attempt. Use attempt IDs and reason codes when you need to distinguish the two. Creation, sender identity, and duplicate sends would each need their own checks. The fixture keeps only a sequence count and a shared approval flag."] }
      ],
      example: { setup: "The log records 1 created, 2 approved by a human, and 3 sent by a worker.", steps: ["Remove the approval row. Sequences 1 and 3 reveal a gap.", "Rename the sent event to 2. The numbering passes but the approval flag remains False."], result: "The validator rejects both edits for two distinct reasons." },
      lab: { trace: "Follow enumerate from 1 and the approved flag. The assertions cover both corrupted histories.", debug: "If the renumbered send passes, look for a check that treats continuity as sufficient.", challenge: "After the assertions, call valid([(1,\"writer\",\"created\"),(2,\"writer\",\"approved\"),(3,\"worker\",\"sent\")]). Explain which condition fails.", extension: "Extend the row shape in a copy with a request ID and explain when a human approval from another request should count." },
      takeaway: "An audit trail should support checking both event order and permitted transitions.",
      check: "Why does renumbering after deleting approval fail to restore a valid history?",
    },
    {
      goal: "Simulate guarded scheduling and referral queuing with a successful retry.",
      sections: [
        { heading: "Bind evidence and approval to the request", paragraphs: ["The invented key is a referral ID and slot is a slot identifier, with no calendar or minute units. The enrolled flag and form token represent this week's Eligibility check and packet evidence. Approval must match the exact request-slot pair before the booking is attempted."] },
        { heading: "Use receipts to replay success safely", paragraphs: ["This toy checks Scheduling constraint by rejecting an occupied slot. It also stores a receipt on successful booking, so a repeated pair returns the recorded result. The audit list records the outcome of each new attempt evaluated."] },
        { heading: "Read the limits of the simulation", paragraphs: ["The program has no actual payer, calendar, or referral service. Failed attempts get no receipt and can be evaluated again. The booking and receipt are in memory and cannot establish recovery if something fails mid-operation."] }
      ],
      example: { setup: "R1 asks for slot 9 twice. R2 also wants 9. R3 asks for 10 without a form.", steps: ["R1's first call reserves 9 and queues the referral. The second returns its receipt without another audit row.", "R2 is marked reschedule because 9 is occupied. R3 is sent to verify because the required form is absent."], result: "Four calls yield one reservation and three distinct audit rows." },
      lab: { trace: "Follow receipt lookup, evidence check, approval check, and slot conflict in order. The assertions check the retry, both failures, and one booked slot.", debug: "If R1 creates two audit rows, inspect whether the receipt returns before the audit append.", challenge: "After the assertions, call commit(\"R4\",10,True,[\"form\"],(\"R4\",11)) and verify slot 10 is still unbooked.", extension: "Describe an audit record that could reconcile a saved reservation with an uncertain referral queue result." },
      takeaway: "A guarded action needs matching evidence, scoped approval, and traceable retry behavior.",
      check: "Why does retrying R1 avoid both a new reservation and a new audit row?",
    },
  ],
  [
    {
      goal: "Project a booking record to the fields a fictional scheduling task needs.",
      sections: [
        { heading: "Start with the purpose", paragraphs: ["Data minimization asks which information a task actually needs. This scheduler's toy contract needs a slot number and route token. It can omit the name, address, and note."] },
        { heading: "Specify fields and their types", paragraphs: ["Build a fresh dictionary with selected fields. The lab requires an integer slot and string route. Week 36's ETL lesson introduced checking exact Python types where Boolean values would otherwise be accepted as integers."] },
        { heading: "Interpret the reduction", paragraphs: ["A 60% decrease in field count measures the size of this projection by field count. It leaves sensitivity and linkability to be assessed separately, including unexpected nested fields."] }
      ],
      example: { setup: "The invented row has slot 9, route T7, name, address, and note.", steps: ["Copy slot and route into the new dictionary. Confirm their types match the interface.", "Compare two output fields with five input fields. Removing three gives 3 ÷ 5 = .60."], result: "The payload has just the delivery fields defined by the fixture." },
      lab: { trace: "Follow the key tuple and type check. The assertions verify exact keys and that an extra input field is ignored.", debug: "If a new field leaks through, check whether the output copies the entire row.", challenge: "After the assertions, try project(dict(raw,route={\"token\":\"T7\",\"note\":\"fiction\"})) and explain the ValueError.", extension: "Draft separate field lists for a fictional reminder and aggregate report." },
      takeaway: "Minimization is a choice about necessary data for a particular purpose.",
      check: "Why does the percentage removed tell you little about the sensitivity of the remaining fields?",
    },
    {
      goal: "Decide whether an actor's role, site, and assignment permit a fictional read.",
      sections: [
        { heading: "Connect roles and actions", paragraphs: ["Role-based access grants permissions to named responsibilities. In this fixture a clinician can read a note, an administrator can book, and an auditor can read an event."] },
        { heading: "Check context alongside the role", paragraphs: ["The toy site must be A and a note read requires an active assignment represented by True. As in Week 44's Referral coordination lesson, permission is tied to more than an action name."] },
        { heading: "Check access when the action happens", paragraphs: ["An assignment can expire or be revoked. Evaluate access at the time of a read or export. Keep separate permissions for actions with different effects."] }
      ],
      example: { setup: "Try four note reads from an assigned A clinician, assigned B clinician, unassigned A clinician, and assigned A administrator.", steps: ["Only the first has the action in its role, the correct site, and an assignment.", "The second fails site, the third assignment, and the fourth action permission."], result: "The output contains one allowed request out of four." },
      lab: { trace: "Follow the chained checks in allow. The assertion also covers a role missing from the map.", debug: "If an unassigned clinician can read, inspect whether the assignment check applies specifically to read_note.", challenge: "After the assertions, compare allow(\"admin\",\"book\",\"A\",False) and allow(\"admin\",\"read_note\",\"A\",True).", extension: "Add an explicit export permission to a copy and describe how you would test revocation independently of note reading." },
      takeaway: "A permission depends on the allowed action and the context in which it is requested.",
      check: "Why does a clinician at site B fail despite having a role that can read notes?",
    },
    {
      goal: "Review declared encryption and key placement for three fictional stores.",
      sections: [
        { heading: "Identify stored copies and keys", paragraphs: ["Encryption at rest protects stored content using cryptography. Cover backups and exports as well as the main store. A key management service, abbreviated KMS, is the expected key location in this mock policy."] },
        { heading: "Distinguish encryption from key management", paragraphs: ["The checker independently records whether encryption is reported and whether the key is separated. An encrypted export with a locally stored key is still flagged by the second check."] },
        { heading: "Ask what evidence the flags represent", paragraphs: ["The code reads inventory fields and performs no encryption. A restore drill can establish whether authorized access works and whether denied access, tampered content, or revoked keys are handled."] }
      ],
      example: { setup: "The primary reports encryption with kms, the backup reports no encryption and no key location, and the export reports encryption with local key storage.", steps: ["Primary meets both fixture predicates. Backup fails both.", "Export satisfies the enabled flag but fails key separation."], result: "One store has no review items, one has two, and one has a single issue." },
      lab: { trace: "Follow the independent if conditions. The assertions check the three different findings.", debug: "If backup reports one issue, make sure one failed check did not skip the other.", challenge: "After the assertions, call findings((False,\"kms\")) and explain why its result differs from the original backup.", extension: "Describe the evidence a simulated restore could produce for authorized and unauthorized attempts." },
      takeaway: "The inventory check identifies declared control gaps and which evidence to seek.",
      check: "Why does the export receive a finding despite reporting encryption?",
    },
    {
      goal: "Link visits using stable pseudonyms and trace who can resolve them.",
      sections: [
        { heading: "Replace direct identity with a controlled token", paragraphs: ["Pseudonymization assigns a replacement identifier while retaining a controlled mapping. This toy creates a random 128-bit token as 32 hexadecimal characters for each new person."] },
        { heading: "Preserve a stable match across visits", paragraphs: ["The same person gets the same token within this in-memory vault. Check for token collisions so two people do not share one identifier. Week 37's Patient-level split lesson shows why matching stable identity matters."] },
        { heading: "Limit reversal and linkage", paragraphs: ["The mock interface lets only a custodian resolve a token. Linked visit patterns and access to the mapping still carry privacy implications. Project-specific pseudonyms can limit cross-project links."] }
      ],
      example: { setup: "Three visits belong to D1, D2, and D1.", steps: ["Generate a token on first seeing D1 and another for D2. The final visit reuses D1's token.", "Count three visits and two unique tokens. Test custodian and analyst access separately."], result: "The program prints aggregate counts and leaves the randomized token strings out of the output." },
      lab: { trace: "Trace the vault lookup and PermissionError. The assertions check stable matching, reversal, and analyst denial.", debug: "If D1 has two tokens, check whether an existing vault entry is reused.", challenge: "After the assertions, call token(\"D2\") again and compare it with rows[1] without printing either value.", extension: "Design a project key for the vault and describe how to verify linkage within a project and separation across projects." },
      takeaway: "Stable tokens retain needed links while the mapping remains a separate control point.",
      check: "Why can an analyst still join repeat visits even when forbidden to reverse a token?",
    },
    {
      goal: "Check whether a field is allowed for a specific stated purpose.",
      sections: [
        { heading: "Evaluate the pair", paragraphs: ["Purpose limitation restricts which data can be used for a defined task. The fixture gives each allowed use as a pair of purpose and field. A permitted purpose can still be paired with an unexpected field."] },
        { heading: "Measure the combinations explicitly", paragraphs: ["Take four purposes and three fields to get 12 pairs. Test membership for each pair. The allowed pairs cover route for reminders, count for reporting, and event for maintenance."] },
        { heading: "Recheck delayed actions", paragraphs: ["A queued process may run after approval expires or access is revoked. Use the current purpose policy at the point of execution as well as checking the initial request."] }
      ],
      example: { setup: "The reporting purpose is known to the policy, and route is used by reminders.", steps: ["Test the pair (report, route) and see it missing. Test (report, count) and see it permitted.", "Count the three allowed pairs among all 12 and verify that training has no listed pair."], result: "The same field is allowed in one workflow and held in another." },
      lab: { trace: "Follow product and pair membership. The assertions distinguish allowed reporting from unauthorized field-purpose combinations.", debug: "If every known purpose can use every known field, check whether you split the pair into two separate allowlists.", challenge: "After the assertions, add (\"report\",\"event\") to allowed and recompute checks. Predict the count and explain why this change is specific.", extension: "Sketch a queued report and indicate when to recheck if its approved purpose changes." },
      takeaway: "A field-level purpose rule authorizes a specific combination of field and use.",
      check: "Why is knowing that route is allowed somewhere insufficient for reporting to use it?",
    },
    {
      goal: "Trace a synthetic reminder across a mock data boundary and inspect its recorded decisions.",
      sections: [
        { heading: "Name inputs to the boundary", paragraphs: ["The row has a numbered slot identifier, an opaque routing token, and an invented note. Each call also supplies a role, purpose, and Boolean destination-protection flag. The flag is simulated evidence and performs no verification or encryption."] },
        { heading: "Apply this week's controls together", paragraphs: ["Role-based access and Purpose limitation permit the worker-reminder pair only when protected is True. Data minimization returns only slot and route. The audit records the decision without copying either source text or the route token."] },
        { heading: "Document what the model leaves open", paragraphs: ["A threat model describes the asset, boundary, failure, owner, evidence for the control, and remaining risk. This mock checks just the stated gate and payload."] }
      ],
      example: { setup: "Four requests vary the role, purpose, or destination flag one at a time from the approved reminder.", steps: ["Worker plus reminder plus True returns {\"slot\":7,\"route\":\"opaque-19\"}. Each other request returns None.", "Read allow/hold decisions in the audit. Its strings contain no routing token."], result: "One request crosses the toy boundary. Three tests show independent ways the gate holds a request." },
      lab: { trace: "Follow ok, the audit append, and the payload projection. The assertions check one payload and absence of the note and token in their respective outputs.", debug: "If a held request produces data, inspect whether all conditions joined by and are required.", challenge: "After the assertions, call submit(row,\"worker\",\"reminder\",1). Explain why 1 does not pass the fixture's identity comparison with True.", extension: "Design a clinic-issued token test and specify which records would provide evidence of the issuing clinic." },
      takeaway: "A boundary control has a clear decision rule, a minimal authorized payload, and evidence of its outcome.",
      check: "What protection does the True flag represent, and what does it actually establish in this lab?",
    },
  ],
  [
    {
      goal: "Calculate the share of mature prospective cases with a known label.",
      sections: [
        { heading: "Define entry before observing new data", paragraphs: ["Prospective validation evaluates a frozen system on later cases under predeclared rules. Set the enrollment start, expected follow-up, and outcome definition first. Silent evaluation collects predictions without acting on them."] },
        { heading: "Wait for the outcome horizon", paragraphs: ["Only cases with enough elapsed days are mature. Week 38's Survival analysis lesson shows why incomplete follow-up leaves outcome status unresolved. A mature case can still lack a recorded label."] },
        { heading: "Report missing outcome evidence", paragraphs: ["Divide known mature labels by all mature cases. A case with a recorded 0 is a known non-event and belongs in the numerator. Missing labels can still bias an evaluation."] }
      ],
      example: { setup: "Enrollment starts on day 10, follow-up takes seven days, and the report is on day 20.", steps: ["Exclude day 9. Days 10, 13, and 16 enroll, but only days 10 and 13 have had seven days.", "Day 10 has label 0 and day 13 has no label. Divide one known label by two mature cases."], result: "Completeness is .5 among mature cases. It does not count day 16 as event-free." },
      lab: { trace: "Follow the day comparison and None filter. The assertions check enrollment, maturity, and the observed zero.", debug: "If completeness becomes zero, check whether a truth test dropped label 0.", challenge: "In a copy, change the report day from 20 to 23 and update the mature count. Predict the new completeness before running.", extension: "Write a silent evaluation protocol with an explicit rule for delayed mature labels." },
      takeaway: "Valid denominators distinguish who enrolled, who is mature, and who has a known outcome.",
      check: "Why is one missing mature label included in the completeness denominator?",
    },
    {
      goal: "Weigh an observed time saving against a predefined unresolved-error criterion.",
      sections: [
        { heading: "Define benefit and safety outcomes", paragraphs: ["Clinical utility asks whether use of a system helps the intended workflow or care outcome. In this fictional documentation comparison, utility includes time in minutes and the count of unsupported statements."] },
        { heading: "Compare paired tasks", paragraphs: ["Each baseline and assisted duration belongs to the same task. Subtract assisted minutes from baseline minutes, sum those differences, and divide by total baseline duration."] },
        { heading: "Set an outcome rule before comparison", paragraphs: ["The toy pilot passes only if time saved is positive and extra errors are at most zero. In a study, randomizing or counterbalancing order can reduce the influence of practice and fatigue."] }
      ],
      example: { setup: "Four tasks take 10, 12, 8, and 10 minutes ordinarily and 8, 9, 7, and 8 with assistance.", steps: ["Add ordinary time to get 40 minutes and assisted time to get 32. This is a saving of eight minutes or 20%.", "Assistance adds one unsupported statement while the ordinary tasks have none. The error condition fails."], result: "The fixture reports a time benefit and holds the pilot under its predefined rule." },
      lab: { trace: "Follow strict zip, saved, extra, and passed. The assertion checks both the time saving and the failed combined condition.", debug: "If the pilot passes, inspect whether both conditions are required.", challenge: "In a copy, remove the additional error and revise the expected passed condition. Compare the unchanged duration result.", extension: "Sketch a fictional comparison where reviewers alternate which interface they use first and record time and effort separately." },
      takeaway: "Time saved is one part of utility, alongside the outcomes the workflow must protect.",
      check: "Why would measuring review time alone give a different pilot decision?",
    },
    {
      goal: "Compare how two review interfaces affect detection and false alarms.",
      sections: [
        { heading: "Study the reviewer using the interface", paragraphs: ["Human factors asks how layout, workload, and interruptions affect a person's ability to notice and correct problems. As in Week 43's Clinician verification lesson, the reviewer needs access to relevant source evidence."] },
        { heading: "Count both missed and false flags", paragraphs: ["A discrepancy found is a true positive. A flag on a clean draft is a false alarm. Use Week 37's Class imbalance denominators: divide detected discrepancies by all discrepant drafts and false alarms by all clean drafts."] },
        { heading: "Test representative interruptions", paragraphs: ["Review order and repeated exposure can change performance. A simulated study can vary interface order and include interrupted review, ambiguous attribution, and recovery after an edit."] }
      ],
      example: { setup: "Four drafts have reference flags [1,0,1,0]. The compact interface flags only the first.", steps: ["Compact detects one of two and raises no false alarms among two clean drafts.", "A side-by-side interface flags the first three. It detects both discrepancies and raises one false alarm on a clean draft."], result: "Sensitivity rises from .5 to 1, while false-alarm rate rises from 0 to .5." },
      lab: { trace: "Follow pair ordering and truth counts. The assertions verify both fractions for each interface.", debug: "If the side-by-side false-alarm rate is one-quarter, check which drafts belong in its denominator.", challenge: "After the assertions, try review([0,1,0,1]) and explain the resulting tradeoff.", extension: "Add a toy time-to-recovery measure to an interrupted review script and identify the starting and stopping events." },
      takeaway: "Interface performance includes what users catch, what they miss, and what extra work they take on.",
      check: "Why does the interface that finds both discrepancies still warrant a false-alarm measurement?",
    },
    {
      goal: "Distinguish a change in overall accuracy from a change in accuracy within a group.",
      sections: [
        { heading: "Define what can drift", paragraphs: ["A deployed model can see different inputs, different relationships between inputs and outcomes, or different aggregate performance over time. Week 40's Dataset shift lesson introduced separating population mix from within-group rates."] },
        { heading: "Compare periods with common weights", paragraphs: ["Find accuracy for each group in both periods. Apply the old group shares to the new group accuracies to estimate the aggregate under the old mix."] },
        { heading: "Verify the reason with evidence", paragraphs: ["A case mix explanation depends on consistent definitions and labels. Delayed outcome reporting or small groups can obscure a true performance change. Report counts and investigate data changes."] }
      ],
      example: { setup: "Group A accuracy is 1 and B accuracy is .5. A falls from 80% to 20% of cases.", steps: ["The old overall accuracy is .8 × 1 + .2 × .5 = .9. The new aggregate is .2 × 1 + .8 × .5 = .6.", "Use old shares with new group rates to obtain .9 again."], result: "The drop is explained by the simulated mix change with stable within-group accuracy." },
      lab: { trace: "Follow cohort, group filtering, and the weighted assertion. The flag in each tuple records whether a prediction was correct.", debug: "If rates change unexpectedly, inspect the generated row counts. Use even counts for group B in the supplied generator.", challenge: "After the assertions, make a copy of old with all Group B correctness flags set to zero and compute accuracy.", extension: "Compare the weighted results and explain how you would investigate a lower rate within one group." },
      takeaway: "Compare group performance and group mix before attributing a drop to changed model behavior.",
      check: "Why does a common mix restore the old accuracy in the original example?",
    },
    {
      goal: "Calculate net benefit for a toy action rule at several probability thresholds.",
      sections: [
        { heading: "Translate a threshold into a tradeoff", paragraphs: ["Decision curve analysis compares the value of decisions at specified risk cutoffs. Here one detected event is worth one unit and a false positive costs p ÷ (1−p) units at threshold p."] },
        { heading: "Count decisions and compare simple policies", paragraphs: ["Add the benefits of true positives and subtract weighted false positives. Divide by all cases. Evaluate the same cost when comparing actions for everybody, nobody, and the model rule."] },
        { heading: "Explain threshold dependence", paragraphs: ["In Week 38's AUROC lesson, a ranking can stay unchanged after transforming probabilities. The same transformation can change who crosses a numeric cutoff, which changes the net benefit of acting."] }
      ],
      example: { setup: "Five cases include two events. At p=.25 the model flags scores .9, .6, and .4.", steps: ["Those flags yield two true positives and one false positive. With cost .25 ÷ .75 = 1/3, benefit is (2−1/3) ÷ 5 ≈ .333.", "Acting on all gives (2−3/3) ÷ 5 = .2. Acting on none gives zero."], result: "The model beats both toy comparisons at .25, while other thresholds can change that ordering." },
      lab: { trace: "Follow benefit's sum and population denominator. The assertions check the model and all-case values at .25.", debug: "If false flags are charged .25, check the division by 1−p.", challenge: "After the assertions, compare benefit(.25,lambda s:s*s>=.25) to the original model rule and inspect which event is missed.", extension: "For cutoffs .5 and .75, calculate which action has the highest net benefit in the printed results." },
      takeaway: "Net benefit combines detections and false alarms using a threshold-specific tradeoff.",
      check: "Why can two models with unchanged ordering have different net benefits at .25?",
    },
    {
      goal: "Apply a prospective safety rule to mature fictional drafts and explain the pause result.",
      sections: [
        { heading: "Write protocol fields before evaluation", paragraphs: ["The synthetic tuples give enrollment day, a probability-like error score, and a reference label with 1 for a discrepancy. The protocol starts on day 10, requires seven days of follow-up, and flags scores at least .5. The report time is day 20."] },
        { heading: "Measure the safety endpoint", paragraphs: ["Use Prospective validation to identify mature drafts. Use Human factors detection vocabulary to count caught discrepancies and misses. The fictional rule pauses on any mature missing label or missed discrepancy."] },
        { heading: "Keep outcomes and authority explicit", paragraphs: ["The code is an exercise for protocol logic with invented scores. Named review ownership, site strata, missing predictions, and investigation steps would be separate parts of a complete protocol."] }
      ],
      example: { setup: "Five drafts arrive on days 10, 11, 12, 13, and 19.", steps: ["The first four have seven days elapsed. Only the day-10 discrepancy, scored .8, reaches the cutoff. The day-11 discrepancy scores .3.", "Sensitivity is 1 ÷ 2. The miss activates the pause even though mature labels are present."], result: "The printed review result is the protocol decision, and the day-19 case remains pending." },
      lab: { trace: "Follow the eligible filter, tp, fn, and pause. The assertion checks all three pieces.", debug: "If day 19 produces a missing-label pause, inspect whether maturity was checked before endpoint counts.", challenge: "In a copy, change the cutoff to .3. Predict the new counts and pause flag, update the assertion, then rerun.", extension: "Count false alarms for both thresholds and describe a review record for the original pause." },
      takeaway: "A prospective safety endpoint needs a fixed cohort clock, denominator, cutoff, and response.",
      check: "Why can complete outcome labels still produce a safety pause?",
    },
  ],
  [
    {
      goal: "Describe a software function's intended use and identify a change that needs review.",
      sections: [
        { heading: "Write the intended purpose and scope", paragraphs: ["Software as a medical device is a concept for software intended for a medical purpose that functions independently of hardware medical devices. Intended use describes what the output is for, who uses it, where, and which population is in scope."] },
        { heading: "Identify changes in claims", paragraphs: ["Formatting synthetic drafts and prioritizing people imply different decisions downstream. Record exclusions and compare proposed claims to the previously documented set before considering any change in scope."] },
        { heading: "Use the checker as evidence preparation", paragraphs: ["This fixture checks missing fields and changed claims. A determination for real software depends on applicable rules and facts beyond the mock specification."] }
      ],
      example: { setup: "A student tool intended to format synthetic drafts adds a proposed claim to prioritize people.", steps: ["Compare required fields with the spec. User, population, and output appear. Exclusions and setting are missing.", "Subtract previously approved claims from the proposed set to isolate “prioritize people”."], result: "The output points to two missing fields and one scope change for review." },
      lab: { trace: "Follow the two sorted lists in gaps. The assertion checks the missing fields and new claim.", debug: "If the existing format claim is reported as new, check the direction of set subtraction.", challenge: "After the assertions, add setting=\"classroom\" and exclusions=\"clinical decisions\" to a new spec and call gaps with both claims.", extension: "Describe who receives each proposed output and the decision it could influence." },
      takeaway: "An intended-use record helps detect when a feature changes the decisions the software supports.",
      check: "Why does adding the missing fields leave the new claim on the review list?",
    },
    {
      goal: "Identify an unresolved hazard even when most control tests pass.",
      sections: [
        { heading: "Link hazards to controls and evidence", paragraphs: ["A hazard is a potential source of harm. A control is a measure intended to reduce risk. A risk register records the hazard, its control, and the evidence that it works."] },
        { heading: "Review results by hazard", paragraphs: ["The toy check requires a named control, a nonempty set of tests, and every test in that row passing. A total pass fraction can hide an important failed test."] },
        { heading: "Record residual risk", paragraphs: ["Residual risk is what remains after the control. Passing checks establish behavior under specified test cases. Assign an owner and document cases outside the evidence, using Week 46's prospective and human-factors lessons when needed."] }
      ],
      example: { setup: "Two tests pass for source matching. Two of three pass for encounter locking.", steps: ["The source-matching evidence is complete under the fixture's rule. The encounter-lock evidence includes one failure.", "Four of five checks pass overall but the register still returns misroute."], result: "The output identifies the failed encounter-lock control as an unresolved issue." },
      lab: { trace: "Follow all(tests) and the empty-evidence condition. The assertion checks the failed hazard and a control with no tests.", debug: "If an empty test list passes, remember that Python's all([]) returns True and requires a separate check here.", challenge: "After the assertions, call unresolved((\"encounter lock\",[True,True,True])) and unresolved((\"\",[True])). Explain both outcomes.", extension: "Describe a regression check for switching an encounter while a draft is open and identify what residual risk remains." },
      takeaway: "A risk register keeps a specific failure traceable to the hazard it leaves open.",
      check: "Why is an overall pass percentage insufficient to decide that the mock workflow is ready?",
    },
    {
      goal: "Find why the same synthetic FHIR Observation passes one mock endpoint and fails another.",
      sections: [
        { heading: "Test meaning as well as structure", paragraphs: ["Interoperability means systems can exchange information and use it as intended. Week 34's Resource reference lesson introduced linking an Observation to the right subject. Local endpoint profiles may add expectations."] },
        { heading: "Apply the receiving contract", paragraphs: ["Both mock sites require an Observation with final status and a truthy code.text, such as a nonempty string. Site B also tests whether subject.reference is truthy. A real contract would specify units, coded values, authorization, and identifier resolution."] },
        { heading: "Name the limits of the tests", paragraphs: ["These local checks cover the status, record type, and truthiness of selected fields. Checking a reference’s format and resolving it to a real subject would take additional tests."] }
      ],
      example: { setup: "Start with a final Observation whose code.text is Demo and which has no subject.", steps: ["A accepts because its fields are present. B rejects it because the reference is missing.", "Add Patient/demo and B accepts. Change final to preliminary and the shared status rule rejects it."], result: "The output is [True, True], the acceptance results for A and B on the final record with the reference present." },
      lab: { trace: "Follow the shared checks and the site-specific final condition. The assertions check both endpoint outcomes and a status failure.", debug: "If unknown sites accept the record, inspect the allowed-site test before the local rule.", challenge: "After the assertions, test accept(dict(r,subject={\"reference\":\"\"}),\"B\") and repeat on A.", extension: "Add a fictional coded quantity with units and write tests for preserving value and unit during an exchange." },
      takeaway: "An interoperability test should specify both shared fields and receiver-specific meaning.",
      check: "Why does acceptance by endpoint A give limited evidence about acceptance by B?",
    },
    {
      goal: "Map where a fictional application stores and sends records.",
      sections: [
        { heading: "Inventory components and flows", paragraphs: ["Data residency concerns where information is stored or processed. Draw links from source to destination for API traffic, primary storage, backups, telemetry, and any other paths in scope."] },
        { heading: "Distinguish known and unknown regions", paragraphs: ["The fixture's approved region is R1. A known R2 location prompts transfer review. Unknown locations prompt locating the component. As in Week 45's Purpose limitation lesson, the applicable policy needs the actual context."] },
        { heading: "Trace indirect paths", paragraphs: ["Information can leave a region through backups, remote support, or failover even if the first destination stays in region. Record which facts remain unresolved."] }
      ],
      example: { setup: "The API and store are in R1, backup in R2, and telemetry has no known region.", steps: ["Mark the two R1 nodes in scope. Trace store to backup and record review transfer.", "Trace API to telemetry and record locate. Two of four have confirmed R1 locations."], result: "The report distinguishes a known transfer from an undocumented destination." },
      lab: { trace: "Follow review and the flow endpoint assertion. The assertions check the known and unknown branch results.", debug: "If telemetry is treated as in scope, check what None means before comparing region names.", challenge: "After the assertions, set nodes[\"telemetry\"]=\"R1\" and recompute the audit. Identify the remaining unresolved destination.", extension: "Add a fictional regional failover link and trace all destinations reachable from the API." },
      takeaway: "Residency review follows the entire flow and records evidence for each destination.",
      check: "Why does an unknown region require a different action from a known R2 location?",
    },
    {
      goal: "Measure restoration time and the age of restored data in a toy outage.",
      sections: [
        { heading: "Separate service and state objectives", paragraphs: ["The recovery time objective, RTO, is the target elapsed time to restore service. The recovery point objective, RPO, is the target maximum age of restored data relative to the outage."] },
        { heading: "Reconstruct what was restored", paragraphs: ["A snapshot contains data through a specified time. Compare its timestamp to the outage time and compare the restored entries with those recorded before the outage. Week 36's Provenance lesson helps trace which sources were included."] },
        { heading: "Explain what replay can recover", paragraphs: ["A durable event journal may allow replay of writes made after the snapshot. Restoring availability still leaves reconciliation if any required records cannot be recovered."] }
      ],
      example: { setup: "The outage starts at minute 100. A snapshot covers data through minute 94 and service returns at minute 112.", steps: ["Compute 112−100 = 12 minutes elapsed. That meets the 15-minute time target.", "Compute 100−94 = 6 minutes of snapshot age. That exceeds the five-minute recovery point target. Writes C and D remain missing."], result: "The toy system comes back quickly enough and still has two writes to reconcile." },
      lab: { trace: "Follow the timestamp filter and missing list. The assertion separately checks the two targets and missing entries.", debug: "If only elapsed time is reported, add the snapshot timestamp and check which writes it contains.", challenge: "After the assertions, simulate replaying missing[0] into restored. Recompute the missing list and the newest recovered write's time.", extension: "Describe how your investigation changes if the latest snapshot is unusable." },
      takeaway: "Time to restore and how much data was restored answer different questions.",
      check: "How can a system meet the time target while missing the recovery point target?",
    },
    {
      goal: "Replay offline edits and explain why a duplicate, an older base, and an unapproved region take different paths.",
      sections: [
        { heading: "Attach identity and version to each queued edit", paragraphs: ["Each synthetic operation has an edit key, base version, proposed draft text, and fictional destination region. The record starts at version 1. Data residency gates the destination and a receipt binds a successful key to the submitted base and text."] },
        { heading: "Compare versions before changing a record", paragraphs: ["Only an edit based on the current version can update the draft. The version increments on success. A receipt for the same edit allows a retry without reapplying it. A reused key with different contents signals conflict."] },
        { heading: "Gather evidence beyond the fixture", paragraphs: ["This in-memory replay has no durable queue or crash recovery. A broader design could link an intended-use statement, component and region map, risk register, and measured recovery exercise using this week's Risk management and Recovery time objective lessons."] }
      ],
      example: { setup: "A and B are distinct edits based on version 1 in R1. A is sent twice. C is sent to R2.", steps: ["Apply A, setting text one and version 2. Its retry matches the receipt and returns duplicate.", "B's base is stale and goes to review. C matches version 2 but returns hold because the destination is R2."], result: "Four transmissions produce one mutation. Each remaining response names a different condition." },
      lab: { trace: "Follow destination, receipt, and base checks. The assertion checks all outcomes and the final version.", debug: "If B overwrites one, check whether the current-version comparison runs before update.", challenge: "After the assertions, call sync(\"A\",1,\"changed\",\"R1\") and explain the key conflict.", extension: "For a durable-replay extension, persist edits and receipts locally, interrupt the replay after an applied edit, and measure recovery. Include the processing map, intended use, and unresolved risks with the test results." },
      takeaway: "An offline queue needs evidence tying each mutation to its key, base version, and allowed destination.",
      check: "Why should reusing key A with changed text be different from retrying A unchanged?",
    },
  ],
  [
    {
      goal: "Assign one accountable owner and an action role to each synthetic governance decision.",
      sections: [
        { heading: "Distinguish accountability from execution", paragraphs: ["Clinical governance names how decisions about quality and safety are made. In this matrix A means accountable for the final decision, R means responsible for carrying out work, and C means consulted."] },
        { heading: "Find ambiguous or missing authority", paragraphs: ["This toy rule requires exactly one A and at least one R per decision. Two accountable owners create ambiguity about who has final authority, and no responsible role leaves execution unassigned."] },
        { heading: "Prepare for escalation", paragraphs: ["Week 46’s integration lab, “Apply a prospective safety rule to mature fictional drafts,” sets the pause flag when it misses a discrepancy or lacks a mature label. A governance plan names who takes over when that flag is raised, including after hours."] }
      ],
      example: { setup: "Data quality, pause, and communications each have an owner row. Pause has two roles marked A.", steps: ["Check every row for one A and at least one R. Only pause fails.", "Change ops lead to consulted. The clinical lead remains accountable and the reviewer remains responsible."], result: "The final print shows one accountable owner for each decision." },
      lab: { trace: "Follow conflicts before and after the edit. The assertions check the original conflict and its repair.", debug: "If pause passes with two As, check that the validator requires the A count to equal one.", challenge: "After the assertions, set matrix[\"pause\"][\"reviewer\"]=\"C\" and run conflicts again. Identify the new cause.", extension: "Write a short escalation scenario and define how you would measure the time to find the empowered owner." },
      takeaway: "Governance makes decision authority and responsibility explicit before escalation is needed.",
      check: "Why is one accountable owner and no responsible actor still a conflict in this fixture?",
    },
    {
      goal: "Evaluate whether a human decision releases the exact source and draft versions.",
      sections: [
        { heading: "Identify what the approval covers", paragraphs: ["Human oversight requires a person with authority and access to relevant evidence. The release fixture binds a reviewer approval to both source revision and draft version, extending Week 43's Clinician verification gate."] },
        { heading: "Check the action and version together", paragraphs: ["An approve action is required. A rejection remains a hold even if its versions match. A change to the source or draft invalidates the old approval for release."] },
        { heading: "Make the other decisions meaningful", paragraphs: ["A workflow can record edit, reject, or escalate actions with evidence spans and a responsible reviewer. A passing Boolean gate tests release policy locally and does not measure review quality."] }
      ],
      example: { setup: "A reviewer approves source version 3 with draft version 1.", steps: ["The exact version pair can release. When draft version becomes 2, the same approval fails.", "A rejection of version 2 matches that version but fails the action condition."], result: "One of three attempts releases. An author acting as approver also fails." },
      lab: { trace: "Follow the role, action, and tuple equality. The assertions check original approval, stale approval, rejection, and role.", debug: "If version 2 releases, check that both versions appear in the equality.", challenge: "After the assertions, call releasable((4,1),approval). Explain why source revision matters even when the draft version stayed 1.", extension: "Describe how you would record a correction arriving while a reviewer has the draft open and test the resulting hold." },
      takeaway: "An oversight decision authorizes a particular action on a particular reviewed version pair.",
      check: "Why does a correct source and draft pair still stay held when the decision is reject?",
    },
    {
      goal: "Build a narrow safety argument and verify that evidence applies to the current build.",
      sections: [
        { heading: "Link a claim to evidence", paragraphs: ["A safety case explains why specific risks are acceptably controlled for a defined use. Start with narrow claims, such as quotations are traceable and release requires review, and tie each to an evidence item."] },
        { heading: "Check evidence against the release", paragraphs: ["Week 47's Risk management lesson connects controls to passing tests. Here every evidence item must exist, have passed, and name the current build. A previous success cannot substitute for evidence of this build."] },
        { heading: "Document limits of the argument", paragraphs: ["Evidence can include tests, workflow observations, and incident exercises. A supporting test is evidence for its specified case. Keep scope and gaps visible where behavior, human review, or source quality remain uncertain."] }
      ],
      example: { setup: "Quote passed on build 8. Gate passed on build 7. The release is build 8.", steps: ["Quote supports traceable quotation for the current build. Gate's version does not match.", "Add a build-8 passing gate record. The list of open claims becomes empty."], result: "The exercise now finds evidence on both narrow claims for build 8." },
      lab: { trace: "Follow the evidence tuple lookup and comparison. The assertions check the open gate claim and its closure.", debug: "If build 7 evidence satisfies build 8, inspect whether comparison uses only the pass flag.", challenge: "After the assertions, set evidence[\"quote\"]=(8,False) and call open_claims(8). Predict which claim reopens.", extension: "Add a claim on encounter binding and name a positive test, a negative test, and a limitation outside those tests." },
      takeaway: "A safety argument should show which evidence supports each bounded claim for the released build.",
      check: "Why does a passing gate test from build 7 leave an open claim for build 8?",
    },
    {
      goal: "Apply separate rules for small samples, correction trends, and serious incidents.",
      sections: [
        { heading: "Count events with a denominator", paragraphs: ["A post-deployment monitor tracks outcomes after release. Each synthetic reviewed draft has flag 1 for correction or 0 for none. The trend rule waits for five reviewed drafts before computing a correction fraction."] },
        { heading: "Use distinct triggers", paragraphs: ["A rate exceeding .20 triggers trend review. Exactly .20 does not exceed the threshold. The serious flag takes precedence even when the sample is small or empty."] },
        { heading: "Plan versioned investigation", paragraphs: ["Week 46's Model drift lesson explains why changes in mix or label reporting can affect an aggregate. Track oversight windows by version, check telemetry gaps, and name a responder for each alert."] }
      ],
      example: { setup: "Compare one correction and two corrections in two windows with five reviewed drafts each.", steps: ["One correction is .20 exactly, so continue under the strict rule.", "Two corrections are .40, so review the trend. A reported serious incident escalates before checking count."], result: "The same monitoring system distinguishes ordinary trends from immediate serious events." },
      lab: { trace: "Follow the serious branch, minimum-size check, and rate comparison. The assertions cover the boundary and both alert paths.", debug: "If one of five triggers review, check whether the comparison is > or >=.", challenge: "After the assertions, call action([1,1,0,0]). Then pass True for serious and explain the change.", extension: "Design a version-specific window with one delayed outcome and explain how missing telemetry affects its denominator." },
      takeaway: "A monitoring decision needs a defined denominator, threshold, and escalation owner.",
      check: "Why does serious incident escalation precede the minimum count condition?",
    },
    {
      goal: "Use measurable readiness evidence to decide the next phase of a fictional rollout.",
      sections: [
        { heading: "Define evidence required to advance", paragraphs: ["An implementation plan lays out scope, timing, responsibilities, training, and fallback. The toy gates call for a recovery test, an oversight owner, and trained reviewers. Connect recovery to Week 47's Recovery time objective lesson and oversight to this week's Clinical governance."] },
        { heading: "Separate rollout phases", paragraphs: ["Simulation exercises the process with invented cases. Silent evaluation records predictions without acting on them, as in Week 46's Prospective validation lesson. The toy plan proposes silent evaluation only after all three readiness fields are True."] },
        { heading: "Keep criteria and ownership reproducible", paragraphs: ["Name what evidence satisfies each gate and who checks it. Missing or false fields leave a list of outstanding conditions before the next phase."] }
      ],
      example: { setup: "A fictional record confirms recovery and oversight but flags training as False.", steps: ["Read each required field and collect training in the missing list. The current phase stays simulation.", "Set training to True with everything else unchanged. The next phase becomes silent evaluation."], result: "Each required field must have evidence before advancing one phase." },
      lab: { trace: "Follow record.get and the comparison with True. The assertions check false, all passing, and completely missing inputs.", debug: "If a missing field allows advancement, check whether the function iterates over required fields or just supplied fields.", challenge: "After the assertions, call next_phase(dict(ready,training=\"complete\")). Explain why the status text fails the Boolean check.", extension: "Write the evidence you would show for the recovery, oversight, and training entries and identify each owner." },
      takeaway: "A rollout gate makes advancement depend on specified evidence and accountable review.",
      check: "What evidence is still required when recovery and oversight are both ready?",
    },
    {
      goal: "Integrate source retrieval, encounter matching, and version-bound approval in a CareGrid demonstration.",
      sections: [
        { heading: "Trace the three inputs to a queue decision", paragraphs: ["Each synthetic request contains an encounter key, source version tag, target encounter, draft revision number, and an approval tuple. The fixture supplies one fictional passage under source key v2. Week 42’s integration lab separately checks whether a source is applicable to the query and has text available before formatting a quotation."] },
        { heading: "Require a matching encounter and current review", paragraphs: ["Use this week's Human oversight gate and Week 47's Risk management focus on encounter binding. First require the source key to exist in the source table, then require the target to match the request encounter. Finally check the approval tuple against that encounter, source key, and draft version."] },
        { heading: "Present what the demo establishes", paragraphs: ["There are no actual patient records, trained models, units, or live deliveries. Show a passing path and three failures with traceable reasons. A fuller demo can connect these tests to a safety case, monitor thresholds, and a phased implementation decision."] }
      ],
      example: { setup: "The base tuple is E1, source v2, target E1, draft 2, and approval (E1,v2,2).", steps: ["Source key v2 is in the table and all bindings match, so the reviewed draft queues. An unknown key stops the request before draft assembly.", "Target E2 fails encounter binding. Version 1 approval for version 2 reaches the review gate and fails. One of four queues."], result: "The printed acceptance fraction .25 describes these chosen scenarios, and the review labels identify where the other cases stopped." },
      lab: { trace: "Follow route in order through the source table, draft, and version tuple. The assertion checks all four result labels.", debug: "If the stale approval queues, verify the check includes encounter, source, and current version together.", challenge: "After the assertions, call route(\"E1\",\"missing\",\"E2\",2,(\"E1\",\"v2\",1)). Predict the first reported reason and explain the other failed conditions.", extension: "Present a reproducible four-case demo, a diagram of the three gates, and a safety case citing each test result. State the monitoring thresholds and the phase your fictional implementation plan permits." },
      takeaway: "A capstone demo is reproducible when each routed or held case has a specific evidence trail.",
      check: "Why does a valid quote still leave a draft held if the encounter or approval does not match?",
    },
  ],
];
