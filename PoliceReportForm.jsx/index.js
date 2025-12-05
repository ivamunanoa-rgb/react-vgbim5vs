Rapport de Police Municipale
Nouvelle-Calédonie

Date 
jj/mm/aaaa
Heure 
--:--
Lieu de l'intervention 
{formData.lieu}
Intervenants 
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <FileWarning size={18} className="text-blue-600" />
                  Faits constatés
                </label>
                <textarea
                  name="faits"
                  value={formData.faits}
                  onChange={handleChange}
                  placeholder="Description détaillée des faits constatés..."
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <FileText size={18} className="text-blue-600" />
                  Mesures prises
                </label>
                <textarea
                  name="mesures"
                  value={formData.mesures}
                  onChange={handleChange}
                  placeholder="Actions entreprises, sanctions, suite donnée..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Scale size={18} className="text-blue-600" />
                  Articles de loi applicables (NC)
                </label>
                <textarea
                  name="articles"
                  value={formData.articles}
                  onChange={handleChange}
                  placeholder="Références aux articles du code pénal NC, délibérations, arrêtés..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={generatePDF}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition duration-200 flex items-center justify-center gap-2"
                >
                  <Download size={20} />
                  Télécharger le rapport PDF
                </button>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 text-center">
                <strong>Note :</strong> Ce formulaire fonctionne entièrement dans votre navigateur. 
                Aucune donnée n'est envoyée ou sauvegardée sur un serveur.
              </p>
            </div>
          </div>
        </div>
      </div>

      <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js "></script>
    </div>
  );
};

export default PoliceReportForm;