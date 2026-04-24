package db

import (
	"database/sql"
)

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

func EditTransaction(userID int, id int, name string, transactionCategory string, date string, amount float64, recurring bool) error {
	_, err := DB.Exec(`UPDATE transactions SET name = $3, "transactionCategory"= $4, date=$5, amount=$6, recurring=$7 WHERE "userId" = $1 AND id = $2`,userID, id, name,transactionCategory,date,amount,recurring)
	
	return err
}

func DeleteTransaction(userID int, id int) error {
	_, err := DB.Exec(`DELETE FROM transactions WHERE "userId"=$1 AND id=$2`,userID, id)
	
	return err
}

func GetTransaction(userID int, sortBy string, category string, page int, pagesize int, name string) ([]GetTransactionResponse, error) {

	//sort
	orderClause := ""
	switch sortBy {
	case "Oldest":
		orderClause += "ORDER BY date ASC, id DESC "
	case "A to Z":
		orderClause += "ORDER BY name ASC, date DESC, id DESC "
	case "Z to A":
		orderClause += "ORDER BY name DESC, date DESC, id DESC "
	case "Highest":
		orderClause += "ORDER BY amount DESC, date DESC, id DESC "
	case "Lowest":
		orderClause += "ORDER BY amount ASC, date DESC, id DESC "
	default: 
		orderClause += "ORDER BY date DESC, id DESC "
	}

	//filter
	dbCategory, ok := mapCategory(category)

	//pagination
	pagination := "LIMIT $2 OFFSET $3"
	firstRecord := (page-1)*pagesize
	
	var err error
	var rows *sql.Rows

	query := `SELECT id, name, "transactionCategory", date, amount, recurring FROM transactions WHERE "userId" = $1 `

	term := "%" + name + "%"

	if ok {
		query += `AND "transactionCategory" = $4 AND name ILIKE $5 `
		query += orderClause
		query += pagination
		rows, err = DB.Query(
		query,
		userID,
		pagesize,
		firstRecord,
		dbCategory,
		term,
		)
	} else {
		query += `AND name ILIKE $4 `
		query += orderClause
		query += pagination
		rows, err = DB.Query(
		query,
		userID,
		pagesize,
		firstRecord,
		term,
	)
	}
	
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

func GetTotalTransactionCount(userID int, category string, name string) (int, error){
	dbCategory, ok := mapCategory(category)

	query := `SELECT COUNT(*) FROM transactions WHERE "userId" = $1`

	var err error
	var count int

	term := "%" + name + "%"

	if ok {
		query += ` AND "transactionCategory" = $2 AND name ILIKE $3 `
		err = DB.QueryRow(query, userID, dbCategory, term).Scan(&count)
	} else {
		query += ` AND name ILIKE $2 `
		err = DB.QueryRow(query, userID, term).Scan(&count)
	}

	return count, err
}

func mapCategory(category string) (string, bool){
	m:=map[string]string{
		"Income": "Income",
		"Entertainment": "Entertainment",
		"Bills": "Bills",
		"Groceries": "Groceries",
		"Dining Out": "Dining Out",
		"Transportation": "Transportation",
		"Personal Care": "Personal Care",
		"Education": "Education",
		"Lifestyle": "Lifestyle",
		"Shopping": "Shopping",
		"General": "General",
	}

	dbCategory, ok := m[category]
	
	return dbCategory, ok
}