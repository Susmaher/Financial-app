package db

func CreateBudget(userID int, transactionCategory string, maximum float64, theme string) error {
	_, err := DB.Exec(
		`INSERT INTO budgets ("userId", "budgetCategory", maximum, theme) VALUES ($1, $2, $3, $4)`,
		userID, transactionCategory, maximum, theme,
	)
	return err
}