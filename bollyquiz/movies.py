import csv, json
titles = []
with open('public/bollywood_meta.csv', mode='r') as file:
    reader = csv.reader(file)
    for row in reader:
        #titles = row.split(',')
        print(row)
        titles.append({
            "imdb_id": row[0],
            "title": row[1]
        })
with open("public/titles.json", "w") as file:
    json.dump(titles, file, indent=4)
