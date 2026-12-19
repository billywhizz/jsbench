// internal/options: Node's command-line option values; on lo every option is at its default
const defaults = {}
module.exports = {
  getOptionValue: name => defaults[name],
  getAllowUnauthorized: () => false,
  getEmbedderOptions: () => ({}),
  refreshOptions () {}
}
