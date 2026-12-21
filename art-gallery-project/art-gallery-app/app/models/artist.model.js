module.exports = (sequelize, Sequelize) => {
  const Artist = sequelize.define("artist", {
    id_artist: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    last_name: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    first_name: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    birth_date: {
      type: Sequelize.DATEONLY,
      allowNull: true
    },
    country: {
      type: Sequelize.STRING(50),
      allowNull: true
    }
  }, {
    tableName: "artist",
    timestamps: false
  });
  return Artist;
};
