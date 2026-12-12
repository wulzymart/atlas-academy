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
];
