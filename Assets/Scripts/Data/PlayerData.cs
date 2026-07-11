using System.Collections.Generic;

[System.Serializable]
public class PlayerData
{
    public int xp;

    public int completedMissions;

    public List<int> unlockedMissions = new List<int>();
}