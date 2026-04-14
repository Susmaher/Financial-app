package db

import "fmt"

type GetTransactionResponse struct {
	Id                  int     `json:"id"`
	Name                string  `json:"name"`
	TransactionCategory string  `json:"transactionCategory"`
	Date                string  `json:"date"`
	Amount              float64 `json:"amount"`
	Recurring           bool    `json:"recurring"`
}

func CreateTransaction(userID int, name string, transactionCategory string, date string, amount float64, recurring bool) error {
	_, err := DB.Exec(
		`INSERT INTO transactions ("userId", name, "transactionCategory", date, amount, recurring) VALUES ($1, $2, $3, $4, $5, $6)`,
		userID, name, transactionCategory, date, amount, recurring,
	)
	return err
}

func GetTransaction(userID int, sortBy string, category string) ([]GetTransactionResponse, error) {

	orderClause := "ORDER BY date DESC"
	switch sortBy {
	case "Oldest":
		orderClause = "ORDER BY date ASC"
	case "A+to+Z":
		orderClause = "ORDER BY name DESC"
	case "Z+to+A":
		orderClause = "ORDER BY name ASC"
	case "Highest":
		orderClause = "ORDER BY amount DESC"
	case "Lowest":
		orderClause = "ORDER BY amount ASC"
	}

	categoryClause := ""
	switch category {
	case "Entertainment":
		categoryClause = `AND "transactionCategory" = 'Entertainment'`
	case "Bills":
		categoryClause = `AND "transactionCategory" = 'Bills'`
	case "Groceries":
		categoryClause = `AND "transactionCategory" = 'Groceries'`
	case "Dining+Out":
		categoryClause = `AND "transactionCategory" = 'Dining Out'`
	case "Transportation":
		categoryClause = `AND "transactionCategory" = 'Transportation'`
	case "Personal+Care":
		categoryClause = `AND "transactionCategory" = 'Personal Care'`
	case "Education":
		categoryClause = `AND "transactionCategory" = 'Education'`
	case "Lifestyle":
		categoryClause = `AND "transactionCategory" = 'Lifestyle'`
	case "Shopping":
		categoryClause = `AND "transactionCategory" = 'Shopping'`
	case "General":
		categoryClause = `AND "transactionCategory" = 'General'`
	}

	query := fmt.Sprintf(`SELECT id, name, "transactionCategory", date, amount, recurring FROM transactions WHERE "userId" = $1 %s %s`, categoryClause, orderClause)

	rows, err := DB.Query(
		query,
		userID,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var transactions []GetTransactionResponse

	for rows.Next() {
		var trans GetTransactionResponse
		if err := rows.Scan(&trans.Id, &trans.Name, &trans.TransactionCategory, &trans.Date, &trans.Amount, &trans.Recurring); err != nil {
			return transactions, err
		}
		transactions = append(transactions, trans)
	}

	if err = rows.Err(); err != nil {
		return transactions, err
	}

	return transactions, nil
}
