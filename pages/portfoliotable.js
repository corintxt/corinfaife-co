import React from "react"
import JSONData from "../data/articles.json"

// Currently this loads data from local store rather than fetching from separate GitHub portfolio repo
function getSafeUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl)
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.href
      : null
  } catch {
    return null
  }
}

const Portfolio = () => (
      <table>
        <thead>
          <tr>
              <th width="15%"><b>Date</b></th>
              <th><b>Title</b></th>
              <th><b>Publication</b></th>
          </tr>
        </thead>
        <tbody>
        {JSONData.articles.map((data, index) => {
            const safeUrl = getSafeUrl(data.url)
            return (
              <tr key={safeUrl || index}>
                <td>{data.date}</td>
                <td>{safeUrl ? <a href={safeUrl}>{data.title}</a> : data.title}</td>
                <td>{data.publication}</td>
              </tr>
            )
        })}
        </tbody>
      </table>
)
export default Portfolio